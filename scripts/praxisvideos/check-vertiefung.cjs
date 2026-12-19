'use strict';
const fs = require('node:fs');
const {join} = require('node:path');
const assert = require('node:assert/strict');
const {spawnSync} = require('node:child_process');
const {createHash} = require('node:crypto');
const root = __dirname;
const temp = fs.mkdtempSync(join(fs.realpathSync(require('node:os').tmpdir()),'import-'));
const home = join(temp,'Nutzer mit Leerzeichen');
const privat = 'Library/Application Support/Dachdecker Neu/Lernvideos';
const lib = join(home,privat);

const medien = join(temp,'Vertiefung');
const datei = (lf) => join(lib,lf,'katalog.json');
const lesen = file => fs.readFileSync(file,'utf8');
const mkdir = dir => fs.mkdirSync(dir,{recursive:true});
const sha = p => createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const importieren = (arg='',exit=0,stopp='') => {
  const cmd = join(root,'import-vertiefung.cjs');
  const r = spawnSync(process.execPath,[...(stopp?['--require',join(temp,'test.cjs')]:[]),cmd,medien,...(arg?[arg]:[])],
    {env:{...process.env,HOME:home,STOPP:stopp},encoding:'utf8'});
  assert.equal(r.status,exit,[r.stdout,r.stderr].join('\n'));
  return r.stdout + r.stderr;
};
// Only the integrity of the files matters here. No real videos or user data are needed.
function kurz(lf) {
  const quelle=join(lib,'Originale',lf), fassung='d'.repeat(24), bilder=join(lib,lf,fassung);
  mkdir(quelle); mkdir(bilder);
  const videos=['a','b'].map(n=>{
    const id=n.repeat(24), prefix='/__lernvideo/'+lf+'/'+id, quellDatei=id+'.mp4';
    const p=join(quelle,quellDatei);
    fs.writeFileSync(p,lf+id);
    for(const ext of ['.jpg','.vtt']) fs.writeFileSync(join(bilder,id+ext),lf+id+ext);
    const stat=fs.statSync(p);
    return {id,lernfeldId:lf,titel:lf+n,beschreibung:'Kurzfilm',dauer:32,
      kapitelId:null,einheitId:null,quellDatei,bytes:stat.size,geaendertAm:stat.mtimeMs,
      videopfad:prefix+'.mp4',vorschaubild:prefix+'.jpg',untertitelpfad:prefix+'.vtt'};
  });
  fs.writeFileSync(datei(lf),JSON.stringify({version:1,lernfeldId:lf,quellOrdner:quelle,fassung,videos}));
  return lesen(datei(lf));
}
function paket(lf,n) {
  const dir=join(medien,lf);
  mkdir(dir);
  const videos=Array.from({length:n},(_,i)=>{
    const name='v-'+lf+'-'+String(i+1).padStart(2,'0');
    const datei=name+'.mp4',vorschaubild=name+'.jpg',untertitel=name+'.de.vtt';
    for (const f of [datei,vorschaubild,untertitel]) fs.writeFileSync(join(dir,f),f);
    return {datei,vorschaubild,untertitel,lernfeldId:lf,themaId:name,titel:name,beschreibung:'Vertiefung · Test',dauer:55,
      bytes:fs.statSync(join(dir,datei)).size,sha256:sha(join(dir,datei)),
      bildHash:sha(join(dir,vorschaubild)),textHash:sha(join(dir,untertitel))};
  });
  fs.writeFileSync(join(dir,'lernvideo-kapitel.json'),JSON.stringify({anzahl:n,videos}));
  return videos;
}
function pruefe(lf,alte,neue) {
  const aktiv=JSON.parse(lesen(datei(lf)));
  assert.equal(aktiv.videos.length,alte.length+neue.length);
  assert.equal(new Set(aktiv.videos.map(v=>v.id)).size,aktiv.videos.length);
  assert.deepEqual(aktiv.videos.slice(0,alte.length).map(v=>v.id),alte.map(v=>v.id));
  const ordner=join(lib,lf,aktiv.fassung);
  assert.equal(aktiv.quellOrdner,ordner);
  for(const [i,v] of aktiv.videos.entries()) {
    const p = join(ordner,v.quellDatei);
    assert.equal(fs.statSync(p).mtimeMs,v.geaendertAm);
    const altfilm=i<alte.length;
    const source=altfilm?alte[i]:neue[i-alte.length];
    assert.equal(sha(p),altfilm?sha(join(lib,'Originale',lf,source.quellDatei)):source.sha256);
    if (!altfilm) {
      assert.equal(sha(join(ordner,v.id+'.jpg')),source.bildHash);
      assert.equal(sha(join(ordner,v.id+'.vtt')),source.textHash);
    }
  }
}
try {
  mkdir(home);
  const n5=paket('lf05',22), n6=paket('lf06',14), n7=paket('lf07',18);
  importieren('pruefen');
  assert(!fs.existsSync(lib));
  const alt5=kurz('lf05'),alt6=kurz('lf06');
  const kontrolle = () => {
    assert.equal(lesen(datei('lf05')),alt5);
    assert.equal(lesen(datei('lf06')),alt6);
    assert(!fs.existsSync(datei('lf07')));
  };
  kontrolle();
  const schlecht=join(medien,'lf06',n6[2].datei);
  const richtig=fs.readFileSync(schlecht);
  fs.writeFileSync(schlecht,Buffer.alloc(richtig.length));
  assert.match(importieren('',1),/Beschädigte Datei/);
  kontrolle();
  fs.unlinkSync(schlecht);
  fs.symlinkSync(join(medien,'lf06',n6[1].datei),schlecht);
  assert.match(importieren('',1),/verknüpft/);
  fs.unlinkSync(schlecht);
  fs.writeFileSync(schlecht,richtig);
  kontrolle();
  console.log('Prüflauf, ungültige SHA-256 und abgelehnter Symlink geprüft.');
  fs.writeFileSync(join(temp,'test.cjs'),`
   const fs=require('node:fs');const orig=fs.renameSync;
   fs.renameSync=function(from,to){
     if(process.env.STOPP==='fremd' && to.endsWith('/lf05/katalog.json') && from.endsWith('.tmp')){
       fs.appendFileSync(to.replace('/lf05/', '/lf06/'),' ');
     }
     if(to.endsWith('/lf06/katalog.json') && from.endsWith('.tmp')){
       if(process.env.STOPP==='crash')process.exit(79);
       throw Error('Simulierter Schreibabbruch');
     }
     return orig(from,to);
   };
   if(process.env.STOPP==='platz')fs.statfsSync=()=>({bsize:4096n,bavail:0n});
  `);
  assert.match(importieren('',1,'platz'),/Zu wenig Speicherplatz/);
  kontrolle();
  assert.match(importieren('',1,'fehler'),/Schreibabbruch/);
  kontrolle();
  assert.match(importieren('',1,'fremd'),/Anderweitig geänderte Kataloge/);
  assert.equal(lesen(datei('lf05')),alt5);
  assert.equal(lesen(datei('lf06')),alt6+' ');
  fs.writeFileSync(datei('lf06'),alt6);
  importieren('',79,'crash');
  assert.notEqual(lesen(datei('lf05')),alt5);
  assert.match(importieren('pruefen'),/vor dem abgebrochenen/);
  kontrolle();
  console.log('Speichermangel, Rollback im zweiten Katalog, parallele Änderung und Prozessabbruch mit Wiederanlauf geprüft.');
  importieren();
  pruefe('lf05',JSON.parse(alt5).videos,n5);
  pruefe('lf06',JSON.parse(alt6).videos,n6);
  pruefe('lf07',[],n7);
  const snapshot=['lf05','lf06','lf07'].map(l=>sha(datei(l)));
  assert.match(importieren(),/bereits installiert/);
  assert.deepEqual(snapshot,['lf05','lf06','lf07'].map(l=>sha(datei(l))));
  importieren('zurueck');
  kontrolle();
  importieren('zurueck');
  kontrolle();
  importieren();
  assert.deepEqual(snapshot,['lf05','lf06','lf07'].map(l=>sha(datei(l))));
  const k=JSON.parse(lesen(datei('lf06')));
  fs.unlinkSync(join(k.quellOrdner,k.videos.at(-1).quellDatei));
  importieren('zurueck');
  kontrolle();
  console.log('54 Vertiefungen und vier Altfilme, wiederholter Import und exakte Wiederherstellung inkl. fehlender Filmdatei geprüft.');
} finally { fs.rmSync(temp,{recursive:true,force:true}); }
