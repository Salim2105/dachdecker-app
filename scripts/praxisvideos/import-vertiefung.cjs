#!/usr/bin/env node
'use strict';
// Privater Import für Dachdecker Neu. Es werden nur die ausgewählten Videokataloge geändert.
const fs = require('node:fs');
const {join, dirname, basename, isAbsolute, extname, sep} = require('node:path');
const {createHash, randomUUID} = require('node:crypto');
const {homedir} = require('node:os');

const home = fs.realpathSync(homedir());
const lib = join(home, 'Library/Application Support/Dachdecker Neu/Lernvideos');
const sicherungen = join(lib, 'Sicherungen/Vertiefung');
const sperre = join(lib, '.vertiefung-lock');
const journal = join(lib, '.vertiefung-import.json');
const fach = /^(?:lf0[1-9]|lf1[0124567]|lf13[ab]|anhang[123]|wiso|mathe|deutsch|englisch|zeichnen|pruefung)$/;
const kennung = /^[a-f0-9]{24}$/;
const sha = /^[a-f0-9]{64}$/;
const mib = 1024 * 1024;
const hash = data => createHash('sha256').update(data).digest('hex');
const fingerprint = bytes => bytes === null ? null : hash(bytes);
const bytes = obj => Buffer.from(JSON.stringify(obj, null, 2));
const katalog = lf => join(lib, lf, 'katalog.json');
const frage = (ok, grund) => { if (!ok) throw new Error(grund); };

function status(p) {
  return fs.lstatSync(p, {throwIfNoEntry:false});
}

// Nur vom eigenen Home-Verzeichnis aus anlegen. Einzelne Symlinks würden sonst
// selbst bei einem nicht existierenden Ziel unbemerkt aus der Bibliothek führen.
function ordner(p, anlegen = false) {
  frage(p.startsWith(home + sep), 'Ungültiges Ziel.');
  let ort = home;
  for (const teil of p.slice(home.length + 1).split(sep)) {
    const vorher = ort;
    ort = join(ort, teil);
    if (!status(ort)) {
      if (!anlegen) return vorher;
      fs.mkdirSync(ort, {mode:0o700});
    }
    frage(status(ort).isDirectory(), 'Kein regulärer Zielordner: ' + ort);
  }
  return ort;
}

function datei(p) {
  const stat = status(p);
  frage(stat?.isFile() && fs.realpathSync(p) === p, 'Datei fehlt oder ist verknüpft: ' + p);
  return stat;
}
function lesen(p, max = 4 * mib) {
  frage(datei(p).size <= max, 'Unerwartet große Konfigurationsdatei: ' + p);
  return fs.readFileSync(p);
}
const vorhanden = p => status(p) ? lesen(p) : null;
function json(buf, hinweis) {
  try { return JSON.parse(buf); } catch { throw new Error('Unlesbare Datei: ' + hinweis); }
}
function pruefsumme(p) {
  datei(p);
  const fd = fs.openSync(p, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW);
  const h = createHash('sha256');
  const buf = Buffer.allocUnsafe(mib);
  try {
    let n;
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) h.update(buf.subarray(0, n));
  } finally { fs.closeSync(fd); }
  return h.digest('hex');
}
function atomar(p, buf, exklusiv = false) {
  const tmp = p + '.' + randomUUID() + '.tmp';
  const fd = fs.openSync(tmp, 'wx', 0o600);
  try {
    try { fs.writeFileSync(fd, buf); fs.fsyncSync(fd); } finally { fs.closeSync(fd); }
    if (exklusiv) fs.linkSync(tmp, p);
    else fs.renameSync(tmp, p);
  } finally { if (status(tmp)) fs.unlinkSync(tmp); }
}

// Das Paket kann in einem temporären Verzeichnis auf einem anderen Volume liegen.
// Nur vollständige Teilpakete mit manifestierten, fortlaufenden Dateinamen zulassen.
function quelle(root, lf, zurueck) {
  const dir = join(root, lf);
  frage(status(dir)?.isDirectory(), 'Ungültiger Paketordner: ' + lf);
  const data = lesen(join(dir, 'lernvideo-kapitel.json'));
  const config = json(data, lf);
  const videos = config?.videos;
  frage(Array.isArray(videos) && videos.length > 0 && videos.length <= 999 &&
    (config.anzahl === undefined || videos.length === config.anzahl),
    lf + ' ist unvollständig. Bitte das vollständige Lernfeld entpacken.');
  const themen = new Set();
  const filme = new Set();
  const liste = videos.map((v, i) => {
    const n = 'v-' + lf + '-' + String(i + 1).padStart(2, '0');
    frage(v?.lernfeldId === lf && v.datei === n + '.mp4' && v.vorschaubild === n + '.jpg' &&
      v.untertitel === n + '.de.vtt' && typeof v.themaId === 'string' &&
      /^[\p{L}\d_.:-]{1,200}$/u.test(v.themaId) && !themen.has(v.themaId) &&
      typeof v.titel === 'string' && v.titel.trim() && typeof v.beschreibung === 'string' &&
      Number.isFinite(v.dauer) && v.dauer > 0 && Number.isSafeInteger(v.bytes) && v.bytes > 0 &&
      (v.kapitelId == null || typeof v.kapitelId === 'string') &&
      (v.einheitId == null || typeof v.einheitId === 'string') &&
      [v.sha256,v.bildHash,v.textHash].every(h => typeof h === 'string' && sha.test(h)) &&
      !filme.has(v.sha256), 'Fehlende oder doppelte Filmangaben bei ' + n + '.');
    themen.add(v.themaId);
    filme.add(v.sha256);
    // Die thematische ID bleibt bei Neuverpackung und geänderter Sortierung stabil.
    const id = hash(JSON.stringify(['vertiefung',lf,v.themaId])).slice(0, 24);
    const prefix = '/__lernvideo/' + lf + '/' + id;
    const files = [[v.datei,'.mp4',v.sha256],[v.vorschaubild,'.jpg',v.bildHash],[v.untertitel,'.vtt',v.textHash]]
      .map(([name,ext,digest]) => ({from:join(dir,name),name:id+ext,digest}));
    if (!zurueck) for (const f of files) {
      f.size = datei(f.from).size;
      frage(f.size > 0 && (f !== files[0] || f.size === v.bytes) && pruefsumme(f.from) === f.digest,
        'Beschädigte Datei ' + basename(f.from) + '. Bitte das Paket erneut entpacken.');
    }
    return {files, video:{
      id, lernfeldId:lf, themaId:v.themaId, vertiefung:true,
      kapitelId:v.kapitelId ?? null, einheitId:v.einheitId ?? null,
      titel:v.titel, beschreibung:v.beschreibung, dauer:v.dauer, bytes:v.bytes,
      breite:v.breite ?? 1920, hoehe:v.hoehe ?? 1080, codec:'h264',
      videopfad:prefix + '.mp4', vorschaubild:prefix + '.jpg', untertitelpfad:prefix + '.vtt',
      quellDatei:id + '.mp4',
    }};
  });
  return {lf, liste, paketHash:hash(data)};
}

// Ausschließlich Dateien übernehmen, die der bestehende lokale Katalog dieses
// Lernfelds bereits ausliefert. Alte Exportordner dürfen Unterordner enthalten.
function bisher(lf, buf) {
  if (buf === null) return {videos:[]};
  const k = json(buf, katalog(lf));
  const fehler = 'Der bisherige Katalog für ' + lf + ' ist ungültig. Er bleibt unverändert.';
  frage(k?.version === 1 && k.lernfeldId === lf && kennung.test(k.fassung) &&
    typeof k.quellOrdner === 'string' && isAbsolute(k.quellOrdner) &&
    Array.isArray(k.videos), fehler);
  const ids = new Set();
  const videos = k.videos.map(v => {
    frage(v && v.lernfeldId === lf && typeof v.id==='string' && kennung.test(v.id) &&
      typeof v.titel === 'string' && v.titel.trim() && typeof v.beschreibung === 'string' &&
      Number.isFinite(v.dauer) && v.dauer > 0 &&
      (v.kapitelId === null || typeof v.kapitelId === 'string') &&
      (v.einheitId === null || typeof v.einheitId === 'string') &&
      !ids.has(v.id) && typeof v.quellDatei === 'string' &&
      !v.quellDatei.includes('\\') && !v.quellDatei.split('/').some(s => !s || s === '.' || s === '..'), fehler);
    ids.add(v.id);
    const ext = extname(v.quellDatei).toLowerCase();
    const prefix = '/__lernvideo/' + lf + '/' + v.id;
    const bild = v.vorschaubild === prefix + '.webp' ? '.webp' : '.jpg';
    frage(['.mp4','.webm','.mov','.m4v'].includes(ext) && v.videopfad === prefix + ext &&
      v.vorschaubild === prefix + bild &&
      (v.untertitelpfad === null || v.untertitelpfad === prefix + '.vtt'), fehler);
    const original = join(k.quellOrdner,v.quellDatei);
    const s = datei(original);
    frage(s.size === v.bytes && s.mtimeMs === v.geaendertAm,
      'Das bisherige Original zu „' + v.titel + '“ wurde geändert. Der alte Katalog bleibt erhalten.');
    const files = [{from:original,name:v.id+ext,size:s.size}];
    for (const suffix of v.untertitelpfad ? [bild,'.vtt'] : [bild]) {
      const name = v.id + suffix, from = join(lib,lf,k.fassung,name);
      files.push({from,name,size:datei(from).size});
    }
    return {files, video:{...v,quellDatei:v.id+ext}};
  });
  return {videos,stand:k.vertiefung};
}

function sicherung(lf, neu) {
  return join(sicherungen, lf, neu + '.json');
}
function vorherigeVersion(lf, aktiv, stand) {
  const neu = hash(aktiv);
  const p = sicherung(lf,neu);
  ordner(dirname(p));
  const backup = json(lesen(p, 8*mib), p);
  const vorher = backup.alt === null ? null : Buffer.from(backup.alt,'base64');
  frage(backup.lf === lf && backup.neu === neu && fingerprint(vorher) === stand.basis,
    'Sicherung passt nicht zu ' + lf + '. Keine Wiederherstellung.');
  return vorher;
}

function planen(paket, zurueck) {
  const {lf,liste,paketHash} = paket;
  ordner(dirname(katalog(lf)));
  const alt = vorhanden(katalog(lf));
  if (zurueck) {
    // Auch nach Verlust eines neuen Films bleibt die Sicherung verwendbar.
    const stand = alt && json(alt,katalog(lf))?.vertiefung;
    if (!stand) return null;
    frage(stand.paketHash === paketHash,'Zu ' + lf + ' gehört ein anderes aktives Vertiefungspaket. Bitte das passende Paket verwenden.');
    const vorher = vorherigeVersion(lf,alt,stand);
    bisher(lf,vorher);
    return {lf,alt,neu:vorher,bedarf:0};
  }
  const bestand = bisher(lf,alt);
  const themen = new Set(liste.map(i=>i.video.themaId));
  const neuIds = new Set(liste.map(i=>i.video.id));
  if (bestand.stand?.paketHash === paketHash) {
    vorherigeVersion(lf,alt,bestand.stand);
    const vorhanden = new Map(bestand.videos.map(i=>[i.video.id,i]));
    for (const eintrag of liste) {
      const aktiv = vorhanden.get(eintrag.video.id);
      frage(aktiv?.video.themaId === eintrag.video.themaId && aktiv.files.length === 3 &&
        aktiv.files.every((f,i)=>pruefsumme(f.from) === eintrag.files[i].digest),
        'Die installierten Daten zu „' + eintrag.video.titel + '“ sind unvollständig.');
    }
    return null;
  }
  const behalten = bestand.videos.filter(e=>!(e.video.vertiefung && themen.has(e.video.themaId)));
  frage(!behalten.some(e=>neuIds.has(e.video.id)), 'Doppelte Filmkennung bei ' + lf + '.');
  const alle = [...behalten,...liste];
  const basis = fingerprint(alt);
  const fassung = hash(JSON.stringify([lf,basis,paketHash])).slice(0,24);
  const ziel = join(lib,lf,fassung);
  ordner(ziel);
  let bedarf = 0;
  for (const f of alle.flatMap(e=>e.files)) {
    f.to = join(ziel,f.name);
    if (status(f.to)) {
      frage(datei(f.to).size === f.size && pruefsumme(f.to) === (f.digest ?? pruefsumme(f.from)),
        'Abweichende Datei im Ziel: ' + f.name + '. Sie bleibt erhalten.');
    } else bedarf += f.size;
  }
  return {lf,alt,alle,bedarf,ziel,fassung,stand:{basis,paketHash}};
}

function vorbereiten(plan) {
  ordner(plan.ziel,true);
  for (const eintrag of plan.alle) {
    for (const f of eintrag.files) {
      if (status(f.to)) continue;
      const digest = f.digest ?? pruefsumme(f.from);
      const tmp = f.to + '.' + randomUUID() + '.tmp';
      try {
        fs.copyFileSync(f.from,tmp,fs.constants.COPYFILE_EXCL | fs.constants.COPYFILE_FICLONE);
        fs.chmodSync(tmp,0o600);
        frage(pruefsumme(tmp) === digest,'Fehler beim Kopieren von ' + basename(f.from));
        fs.linkSync(tmp,f.to);
      } finally { if (status(tmp)) fs.unlinkSync(tmp); }
    }
    const s = datei(eintrag.files[0].to);
    frage(s.size === eintrag.video.bytes,'Videogröße weicht ab.');
    eintrag.video.geaendertAm = s.mtimeMs;
  }
  plan.neu = bytes({
    version:1, lernfeldId:plan.lf, fassung:plan.fassung, quellOrdner:plan.ziel,
    vertiefung:plan.stand, videos:plan.alle.map(e=>e.video)
  });
  const neu = hash(plan.neu);
  const p = sicherung(plan.lf,neu);
  ordner(dirname(p),true);
  const daten = bytes({lf:plan.lf,alt:plan.alt?.toString('base64') ?? null,neu});
  frage(plan.neu.length <= 4*mib && daten.length <= 8*mib, 'Videokatalog zu groß.');
  if (status(p)) frage(lesen(p,8*mib).equals(daten),'Vorhandene Sicherung weicht ab.');
  else atomar(p,daten,true);
}

// Die Sperrdatei wird mitsamt PID in einem Schritt sichtbar. Eine inzwischen
// beendete Installation lässt sich beim nächsten Aufruf wieder aufnehmen.
function mitSperre(fn) {
  ordner(lib,true);
  const marker = bytes({pid:process.pid,id:randomUUID()});
  if (status(sperre)) {
    const alt = json(lesen(sperre,1024),sperre);
    frage(Number.isInteger(alt?.pid) && alt.pid > 0, 'Unlesbare Importsperre.');
    let beendet = false;
    try { process.kill(alt.pid,0); } catch (e) { beendet = e.code === 'ESRCH'; }
    frage(beendet,'Ein Filmimport läuft bereits. Bitte warten.');
    const altname = sperre + '.' + hash(bytes(alt));
    // Parallele Starter können die verwaiste Sperre nur einmal beanspruchen.
    fs.linkSync(sperre,altname);
    try {
      frage(lesen(sperre,1024).equals(bytes(alt)), 'Inzwischen hat ein anderer Import begonnen.');
      fs.unlinkSync(sperre);
    } finally { fs.unlinkSync(altname); }
  }
  atomar(sperre,marker,true);
  try { return fn(); }
  finally { if (vorhanden(sperre)?.equals(marker)) fs.unlinkSync(sperre); }
}

// Das Journal enthält ausschließlich Bereichskennungen und Prüfsummen.
// Für den Rollback liegen vollständige Kopien aller bisherigen Kataloge
// auf demselben Volume. Umbenennen benötigt keinen weiteren Speicherplatz.
const rueckweg = (lf,id) => join(lib,lf,'.vorher-' + id + '.json');
function rueckrollen() {
  if (!status(journal)) return;
  const {id,felder} = json(lesen(journal),journal);
  frage(typeof id === 'string' && /^[a-f0-9-]{36}$/.test(id) &&
    Array.isArray(felder) && felder.length && new Set(felder.map(f=>f.lf)).size === felder.length,
    'Ungültiges Wiederherstellungsjournal.');
  const fremd = [];
  for (const {lf,alt,neu} of [...felder].reverse()) {
    frage(typeof lf === 'string' && fach.test(lf) &&
      [alt,neu].every(x=>x === null || (typeof x === 'string' && sha.test(x))),
      'Beschädigter Journaleintrag.');
    const p = katalog(lf);
    ordner(dirname(p));
    const aktiv = fingerprint(vorhanden(p));
    if (aktiv === alt) continue;
    // Eine fremde Änderung darf weder überschrieben werden noch den Rollback
    // der anderen, bereits von uns aktivierten Kataloge verhindern.
    if (aktiv !== neu) {
      fremd.push(lf);
      continue;
    }
    if (alt === null) fs.unlinkSync(p);
    else {
      const kopie = rueckweg(lf,id);
      frage(pruefsumme(kopie) === alt, 'Fehlerhafte Rücksicherung für ' + lf);
      fs.renameSync(kopie,p);
    }
  }
  fs.unlinkSync(journal);
  frage(!fremd.length,'Anderweitig geänderte Kataloge bleiben erhalten: ' + fremd.join(', ') +
    '. Die übrigen Kataloge wurden wiederhergestellt.');
  console.log('Die Kataloge vor dem abgebrochenen Import sind wieder aktiv.');
}

function umschalten(plaene) {
  const id = randomUUID();
  const felder = plaene.map(p=>({lf:p.lf,alt:fingerprint(p.alt),neu:fingerprint(p.neu)}));
  const kopien = [];
  try {
    for (const p of plaene) {
      if (p.alt === null) continue;
      const kopie = rueckweg(p.lf,id);
      atomar(kopie,p.alt,true);
      kopien.push(kopie);
    }
    atomar(journal,bytes({id,felder}),true);
    try {
      for (const p of plaene) {
        const ort = katalog(p.lf);
        frage(fingerprint(vorhanden(ort)) === fingerprint(p.alt),
          'Zwischenzeitlich geänderter Katalog für ' + p.lf + '.');
        if (p.neu === null) fs.unlinkSync(ort);
        else atomar(ort,p.neu,p.alt === null);
      }
      fs.unlinkSync(journal);
    } catch (e) {
      rueckrollen();
      throw e;
    }
  } finally {
    if (!status(journal)) for (const p of kopien) {
      try { if (status(p)) fs.unlinkSync(p); }
      catch { console.warn('Temporäre Sicherheitskopie bleibt erhalten: ' + p); }
    }
  }
}

function starten() {
  const [ordnername,modus = ''] = process.argv.slice(2);
  frage(ordnername && isAbsolute(ordnername) && process.argv.length <= 4 &&
    ['','pruefen','zurueck'].includes(modus),
    'Aufruf: node Import.cjs /Pfad/zum/Paket [pruefen|zurueck]');
  const nurPruefen = modus === 'pruefen', zurueck = modus === 'zurueck';
  frage(status(ordnername)?.isDirectory(), 'Entpackten Paketordner auswählen.');
  const root = fs.realpathSync(ordnername);
  const felder = fs.readdirSync(root).filter(lf=>fach.test(lf)).sort();
  frage(felder.length,'Keine Videopakete im ausgewählten Ordner gefunden.');
  console.log('Prüfe ' + felder.length + ' Bereich(e) …');
  const pakete = felder.map(lf=>quelle(root,lf,zurueck));
  const anzahl = pakete.reduce((n,p)=>n+p.liste.length,0);
  const arbeit = () => {
    const plaene = pakete.map(p=>planen(p,zurueck)).filter(Boolean);
    if (!plaene.length) {
      console.log(zurueck ? 'Keine der gewählten Vertiefungen ist aktiv.' :
        anzahl + ' Vertiefungsfilme sind bereits installiert und geprüft.');
      return;
    }
    const bedarf = plaene.reduce((n,p)=>n+p.bedarf,0);
    const speicher = fs.statfsSync(ordner(lib),{bigint:true});
    const reserve = plaene.reduce((n,p)=>n+(p.alt?.length ?? 0)*4,8*mib);
    frage(speicher.bavail * speicher.bsize >= BigInt(bedarf + reserve),
      'Zu wenig Speicherplatz. Für den Import bitte mindestens ' +
      Math.ceil((bedarf + reserve)/mib) + ' MiB freihalten.');
    if (!zurueck) {
      console.log(anzahl + ' Filme geprüft. Zusätzliche Medien bis zu ' + Math.ceil(bedarf/mib) + ' MiB.');
      if (nurPruefen) return;
      for (const p of plaene) {
        vorbereiten(p);
        console.log(p.lf.toUpperCase() + ' · ' + p.alle.length + ' Filme bereit');
      }
    }
    umschalten(plaene);
    console.log(zurueck ? 'Bisherige Kataloge wiederhergestellt.' :
      'Fertig. Die Vertiefungen findest du unter Lernvideos.');
  };
  // Reine Vorprüfung legt keine Ordner an. Nach einem Prozessabbruch zuerst
  // die letzte Transaktion unter Sperre zurücknehmen.
  ordner(lib);
  if (nurPruefen && !status(journal) && !status(sperre)) arbeit();
  else mitSperre(() => {
    rueckrollen();
    arbeit();
  });
}

try { starten(); } catch (e) {
  console.error('Import angehalten. ' + e.message);
  process.exitCode = 1;
}
