"use client";
import { nummern } from "@/lib/dachdetails";
import { feldnummern, GANZE_WAND, losenPutzEntfernen } from "@/lib/lf06Putz";
import { anrissMm, brettlaenge, schnitt } from "@/lib/lf05Holz";
import { Bogenlehre, Zuschnitt } from "./RohrWerkzeuge";
import { RohrBedienung } from "./RohrBedienung";
import type { RinnenSituation } from "@/lib/lernspieleRinne";
import { useId } from "react";
import type {
  PraxisVariante,
  SpielAntwort,
  SpielAktion,
} from "@/lib/lernspieleTypen";

export function PraxisBedienung({
  variante, aufbau, anriss,
  antwort,
  aktion,
}: {
  variante: PraxisVariante;
  aufbau?: RinnenSituation;
  anriss?: string;
  antwort: SpielAntwort;
  aktion: (a: SpielAktion) => void;
}) {
  const uid = useId();
  const holz = variante.modell==="lf05" && "schnittmass" in antwort.werte;
  const w = antwort.werte;
  const marke = holz ? anrissMm(anriss,brettlaenge(variante)) : null;
  const bereit = !holz || !!schnitt(brettlaenge(variante), Number(w.schnittmass), Number(w.schnittseite));
  return (
    <div style={{ display: "grid", gap: 16 }}>
      {variante.felder.map((f) => {
        const raw = antwort.werte[f.id] ?? String(f.start),
          parsed = Number(raw.replace(",", ".")),
          value = Number.isFinite(parsed) && raw.trim() ? parsed : f.start;
        const set = (n: number | string) =>
          aktion({ typ: "wert", feld: f.id, wert: String(n) });
        return (
          <section
            key={f.id}
            aria-labelledby={uid + f.id}
            style={{
              padding: 12,
              border: "1px solid var(--border)",
              borderRadius: 12,
            }}
          >
            <h3 id={uid + f.id} style={{ fontWeight: 750, marginBottom: 9 }}>
              {f.label}
            </h3>
            {/^vor[12]-/.test(f.id) ? <p>
              {f.steuerung==="maske" ? "Gesetzt · "+(nummern(value)||"keine") : raw+" "+f.einheit}
              {" · In Auftrag "+f.id[3]+" ändern"}
            </p> : f.id==="blechkante" ? <p>{value}° · In Auftrag 1 ändern</p>
              : f.id==="festpunkt" ? <p>{value ? "Stelle "+value : "Ungültige Stelle"} · In Auftrag 2 ändern</p>
              : f.id==="konsolen" ? <p>{value===15 ? "Alle vier Konsolen sind eingesetzt." :
              "In Auftrag 1 fehlt die Befestigung an Stelle "+[1,2,3,4].filter(i=>!(value & (1<<(i-1)))).join(", ")+"."}</p> :
              f.id==="durchlass" ? <p>{value>0 ? value+" mm frei. Vergleiche mit dem Plan." :
                "Kein freier Spalt. Prüfe Maß und Reststück in Auftrag 2."}</p> :
              f.id==="vorbereitung" || f.id==="einbettung" ? <p>{value===f.max ?
                (f.id==="vorbereitung" ? "Alle vier Stellen sind vorbereitet." : "Die Breite stimmt und alle sechs Felder sind eingebettet.") :
                f.id==="vorbereitung" ? "In Auftrag 1 noch bearbeiten · Stelle "+[1,2,3,4].filter(i=>!(value & (1<<(i-1)))).join(", ") :
                "Prüfe in Auftrag 2 die Vliesbreite und alle sechs Felder."}</p>
              : f.id==="haftgrund" ? <p>Die vier Stellen aus Auftrag 1 liegen in den Ecken der Wand. Der Zustand beim Aufziehen bleibt unter der Putzschicht erhalten.</p>
              : f.id==="haftprobe" ? <div>
                <p role="status">{Number(w.putz)!==GANZE_WAND ? "Schließe alle zwölf Felder vor der Haftprobe." :
                  !value ? "Die Fläche ist geschlossen. Prüfe, ob sie auch hält." :
                  w.haftgrund==="15" ? "Alle vier Eckstellen halten im Modell." :
                  "Lose Schicht in Feld "+feldnummern(15 ^ Number(w.haftgrund)).join(", ")+". Nimm sie ab und bereite die dunklen Stellen in Auftrag 1 vor."}</p>
                {value===1 && w.haftgrund!=="15" ?
                  <button type="button" style={{minHeight:44,padding:8,borderRadius:8,border:"1px solid var(--border)"}}
                    onClick={()=>aktion({typ:"wert",feld:"putz",wert:String(losenPutzEntfernen(Number(w.putz),Number(w.haftgrund)))})}>
                    Lose Schicht abnehmen
                  </button> :
                  <button type="button" disabled={Number(w.putz)!==GANZE_WAND || value===1} onClick={()=>set(1)}
                    style={{minHeight:44,padding:8,borderRadius:8,border:"1px solid var(--border)"}}>Haftung prüfen</button>}
              </div> : holz && f.id==="schnittmass" ?
              <div>
                <p>{marke===null ? "Prüfe in Auftrag 1 den Anriss. Gib das Maß auf höchstens einen Millimeter genau ein." :
                  "Am Winkel eingestellt · "+marke+" mm"}</p>
                {value>0 && <p role="status">Auf dem Sägeplatz · {value} mm{value!==marke?" · Der Winkel wurde seit der Übernahme geändert.":""}</p>}
                {value>0 && value!==marke && <p>Bei einer neuen Übernahme beginnst du mit einem ungesägten Brett.</p>}
                <button type="button" disabled={marke===null||value===marke}
                  style={{minHeight:44,padding:8,borderRadius:8,border:"1px solid var(--border)"}}
                  onClick={()=>set(marke??0)}>Anriss übernehmen</button>
              </div> : aufbau?.montage && f.id==="schnitt" ?
              <Zuschnitt aufbau={aufbau} setzen={set}/> :
              aufbau?.montage && (f.id==="schwenk" || f.id==="ausladung") ?
              <Bogenlehre aufbau={aufbau} feld={f.id} setzen={set}/> :
              aufbau?.montage && (f.id==="ansetzen" || f.id==="bauteile") ?
              <RohrBedienung aufbau={aufbau} setzen={set}/> : f.steuerung === "auswahl" ? (
              <div role="group" aria-label={f.label}>
                {f.optionen?.map((text, i) => (
                  <label
                    key={text}
                    style={{
                      display: "flex",
                      gap: 8,
                      padding: "10px 0",
                      alignItems: "start",
                    }}
                  >
                    <input
                      type="radio"
                      name={uid + f.id}
                      disabled={holz && f.id==="schnittseite" && (!Number(w.schnittmass)||Number(w.saege)>0)}
                    checked={value === i + 1}
                      onChange={() => set(i + 1)}
                    />
                    <span>{text}</span>
                  </label>
                ))}
              </div>
            ) : f.steuerung === "folge" ? (
              <>
                <p>
                  Bauteile in deiner Einbaureihenfolge auswählen. Danach kannst
                  du einzelne Schritte zurücknehmen.
                </p>
                <ol>
                  {String(value || "")
                    .split("")
                    .map((digit, i) => (
                      <li key={digit}>
                        {i + 1}. {f.optionen?.[Number(digit) - 1]}
                      </li>
                    ))}
                </ol>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {[...(f.optionen ?? [])]
                    .map((text, i) => ({ text, n: i + 1 }))
                    .reverse()
                    .map(({ text, n }) => (
                      <button
                        key={n}
                        type="button"
                        disabled={String(value).includes(String(n))}
                        onClick={() =>
                          set((value === 0 ? "" : String(value)) + n)
                        }
                        style={{
                          padding: 10,
                          minHeight: 44,
                          border: "1px solid var(--border)",
                          borderRadius: 8,
                        }}
                      >
                        {text}
                      </button>
                    ))}
                </div>
                <button
                  type="button"
                  disabled={!value}
                  onClick={() => set(String(value).slice(0, -1) || "0")}
                >
                  Letztes Bauteil zurücknehmen
                </button>
              </>
            ) : f.steuerung === "maske" ? (
              <>
                <div
                  role="group"
                  aria-label={f.label}
                  style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${f.spalten},minmax(0,1fr))`,
                    gap: 6,
                  }}
                >
                  {Array.from(
                    { length: Math.round(Math.log2(f.max + 1)) },
                    (_, i) => (
                      <button
                        type="button"
                        key={i}
                        aria-label={f.label + " · Feld " + (i + 1)}
                        aria-pressed={Boolean(Math.round(value) & (1 << i))}
                        onClick={() => set(Math.round(value) ^ (1 << i))}
                        style={{
                          order: f.id==="nocken" && variante.felder.some(f=>f.id==="vor1-schuerze") ? 4-2*Math.floor(i/2)+i%2 : f.id==="ziegel" ? 8-Math.floor(i/4)*4+i%4 : undefined,
                          minHeight: 44,
                          border: "1px solid var(--border)",
                          borderRadius: 8,
                          background:
                            Math.round(value) & (1 << i)
                              ? "var(--brand-teal)"
                              : "var(--surface-2)",
                          color:
                            Math.round(value) & (1 << i)
                              ? "var(--ink)"
                              : "var(--text)",
                          fontWeight: 750,
                        }}
                      >
                        {i + 1}
                        {Math.round(value) & (1 << i) ? " ✓" : ""}
                      </button>
                    ),
                  )}
                </div>
                <p style={{ fontSize: 12, marginTop: 6 }}>
                  {f.id==="ziegel" ? "Unten an der Traufe beginnen. Ziehe einen Ziegel vom runden Griff auf eine freie Nummer oder wähle das Feld direkt. Erneutes Antippen nimmt ihn wieder ab." :
                    "Tippe dieselben Bereiche direkt am Modell oder nutze diese nummerierten Felder."}
                </p>
              </>
            ) : f.steuerung === "schalter" ? (
              <button
                type="button"
                disabled={holz && f.id==="gespannt" && !bereit}
                aria-pressed={value === 1}
                onClick={() => set(value === 1 ? 0 : 1)}
                style={{
                  minHeight: 44,
                  padding: "8px 12px",
                  border: "1px solid var(--border)",
                  borderRadius: 8,
                  background:
                    value === 1 ? "var(--brand-teal)" : "var(--surface-2)",
                  color: value === 1 ? "var(--ink)" : "var(--text)",
                }}
              >
                {variante.modell==="lf11" && (f.id==="oben" || f.id==="unten")
                  ? value===1 ? "✓ Offen · Schließen" : "Geschlossen · Öffnen"
                  : f.id==="kanalfrei"
                  ? value===1 ? "✓ Entfernt · Zurücklegen" : "Reststück herausnehmen"
                  : value === 1
                  ? "✓ Aktiv – erneut antippen zum Zurücknehmen"
                  : "Jetzt am Modell ausführen"}
              </button>
            ) : f.steuerung === "hub" ? (
              <>
                <progress
                  aria-label={f.label}
                  max={f.max}
                  value={value}
                  style={{ width: "100%" }}
                />
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <button
                    type="button"
                    disabled={
                      value >= f.max || !bereit ||
                      (variante.modell === "lf05" &&
                        antwort.werte.gespannt !== "1")
                    }
                    onClick={() => set(Math.min(f.max, value + f.schritt))}
                    style={{
                      minHeight: 44,
                      padding: "8px 12px",
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                    }}
                  >
                    Einen virtuellen Sägehub ausführen
                  </button>
                  <button type="button" onClick={() => set(f.start)}>
                    {holz ? "Neues Brett mit diesem Anriss" : "Zurücksetzen"}
                  </button>
                </div>
                {variante.modell === "lf05" &&
                  antwort.werte.gespannt !== "1" && (
                    <p>{bereit ? "Spanne zuerst das virtuelle Werkstück." : "Übernimm den Anriss und wähle eine Schnittseite."}</p>
                  )}
              </>
            ) : (
              <>
                <label
                  style={{ display: "flex", gap: 8, alignItems: "center" }}
                >
                  <input
                    aria-label={f.label}
                    inputMode="decimal"
                    value={raw}
                    onChange={(e) => set(e.target.value)}
                    style={{
                      width: "100%",
                      minWidth: 0,
                      padding: 10,
                      border: "1px solid var(--border)",
                      borderRadius: 8,
                      background: "var(--surface-2)",
                    }}
                  />
                  <span>{f.einheit}</span>
                </label>
                <input
                  aria-label={f.label + " einstellen"}
                  type="range"
                  min={f.min}
                  max={f.max}
                  step={f.schritt}
                  value={Math.max(f.min, Math.min(f.max, value))}
                  onChange={(e) => set(e.target.value)}
                  style={{ width: "100%", minHeight: 40 }}
                />
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
