"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as T from "three";
import { fensterprobe, gesetzt, grad, reihe, stauprobe } from "@/lib/dachdetails";
import { Griff, Punkt, Rohr, Spur, Teil, stufe, type Bau, type Ort } from "./DetailWerkzeug";

const boden = 0.61;
const hoehe = (cm: number) => cm * 0.07;

function Stauwasser({ bau }: { bau: Bau }) {
  const wasser = useRef<T.Mesh>(null);
  const { p, teil } = bau;
  const { ist: w } = teil;
  useFrame(() => {
    if (!wasser.current) return;
    const t = stufe(p);
    wasser.current.visible = t > 0;
    wasser.current.position.y = boden + hoehe(stauprobe(teil, t).pegel);
  });
  const y = boden + hoehe(w.nothoehe);
  return (
    <>
      <mesh ref={wasser} visible={false} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[7.4, 4.76]} />
        <meshStandardMaterial color="#1eabdc" transparent opacity={0.59} depthWrite={false} />
      </mesh>
      {!!w.notfrei && (
        <Spur
          p={p}
          start={w.nothoehe / 22}
          punkte={[
            [2.6, y + 0.06, 1.97],
            [2.6, y + 0.06, 2.88],
            [2.6, y - 0.18, 3.04],
            [2.6, 0.03, 3.05],
          ]}
        />
      )}
      {stauprobe(teil).ueberstaut && (
        <Spur
          p={p}
          start={w.aufkantung / 220}
          fehler
          punkte={[
            [0, boden + hoehe(w.aufkantung / 10) + 0.11, -0.26],
            [0, boden + hoehe(w.aufkantung / 10) + 0.11, -0.59],
            [0, boden + 0.03, -0.59],
          ]}
        />
      )}
    </>
  );
}

function Manschette({ bau }: { bau: Bau }) {
  const { teil } = bau;
  const { ist: w, station: s } = teil;
  const h = hoehe(w.aufkantung / 10);
  return (
    <group position={[0, boden + 0.09, -1.03]}>
      <Rohr a={[0, 0, 0]} b={[0, 1.91, 0]} r={0.39} farbe="#dbe3df" />
      <mesh rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.41, 0.84, 64]} />
        <meshStandardMaterial color="#ad422c" />
      </mesh>
      <mesh position={[0, 0.017, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.41, 0.85, 64, 1, -Math.PI / 2, grad(w.manschette)]} />
        <meshStandardMaterial color="#2a887f" />
      </mesh>
      <mesh position={[0, h / 2, 0]}>
        <cylinderGeometry args={[0.43, 0.43, h, 48, 1, true, 0, grad(w.manschette)]} />
        <meshStandardMaterial color="#4b767b" />
      </mesh>
      <mesh position={[0, h, 0]} rotation={[-Math.PI / 2, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.43, 0.034, 8, 48, grad(w.manschette)]} />
        <meshStandardMaterial color="#f0bc52" />
      </mesh>
      {s === 1 && (
        <>
          <Griff bau={bau} feld="manschette" name="Manschette schließen" ort={[-1.89, 0.17, 1.05]} />
          <Griff bau={bau} feld="aufkantung" name="Aufkantung hochziehen" ort={[1.93, h, 0.18]} achse="hoch" />
        </>
      )}
    </group>
  );
}

export function Ablauf({ bau }: { bau: Bau }) {
  const { p, teil } = bau;
  const { ist: w, soll, station: s } = teil;
  const tief = soll.ablauf;
  const y = (x: number) => boden + Math.abs(x - tief) * 0.032;
  const probe = stauprobe(teil);
  const schwelle = boden + hoehe(w.nothoehe);
  return (
    <>
      <Teil ort={[0, 0.28, 0]} mass={[7.6, 0.55, 4.98]} farbe="#616e76" art="moertel" />
      {[-3.72, 3.72].map((x) => {
        const mitte = (x + tief) / 2;
        return (
          <group key={x}>
            <Teil
              ort={[mitte, y(mitte) - 0.052, 0]}
              mass={[Math.abs(x - tief) + 0.01, 0.1, 4.84]}
              dreh={[0, 0, Math.sign(x) * Math.atan(0.032)]}
              farbe="#546473"
              art="schieferplatte"
            />
            <Teil ort={[x, 1.31, 0]} mass={[0.13, 1.84, 4.9]} farbe="#b6c0c2" art="moertel" />
            {s === 0 && (
              <Spur
                p={p}
                fehler={!!probe.versatz}
                punkte={[
                  [x * 0.88, y(x) + 0.21, 0.83],
                  [tief, boden + 0.12, 0.83],
                  [tief, probe.versatz ? boden + 0.1 : boden, 0.61],
                ]}
              />
            )}
          </group>
        );
      })}
      <Teil ort={[0, 1.31, -2.43]} mass={[7.55, 1.84, 0.13]} farbe="#b6c0c2" art="moertel" />
      {reihe(13).map((i) => (
        <Teil
          key={i}
          ort={[(i - 6) * 0.5, y((i - 6) * 0.5) + 0.013, 1.74]}
          mass={[0.025, 0.022, i % 2 ? 0.13 : 0.25]}
          farbe="#f3d37d"
        />
      ))}
      <group position={[w.ablauf, y(w.ablauf) + 0.031, 0.61]}>
        <mesh rotation-x={-Math.PI / 2}>
          <torusGeometry args={[0.37, 0.058, 8, 32]} />
          <meshStandardMaterial color="#cfdee3" />
        </mesh>
        <Rohr a={[0, -0.04, 0]} b={[0, 0.025, 0]} r={0.35} farbe={s === 2 ? "#bf4928" : "#101c24"} />
        {reihe(5).map((i) => (
          <Teil
            key={i}
            ort={[(i - 2) * 0.124, 0.043, 0]}
            mass={[0.042, 0.04, 0.65 - 0.054 * (i - 2) ** 2]}
            farbe="#c8d6dd"
          />
        ))}
        {s === 0 && <Griff bau={bau} feld="ablauf" ort={[-w.ablauf * 0.2, 0, 1.59]} name="Einlauf verschieben" />}
      </group>
      {s > 0 && <Manschette bau={bau} />}
      {s === 1 && (
        <Spur
          p={p}
          fehler={!!probe.offen}
          punkte={reihe(25).map((i) => {
            const t = grad((w.manschette * i) / 24);
            return [0.69 * Math.sin(t), boden + 0.21, -1.03 + 0.69 * Math.cos(t)];
          })}
        />
      )}
      {s === 2 && (
        <>
          <Teil ort={[-0.77, 0.6, 2.43]} mass={[5.98, 0.43, 0.12]} farbe="#93a2a9" />
          <Teil ort={[3.38, 0.6, 2.43]} mass={[0.73, 0.43, 0.12]} farbe="#93a2a9" />
          {[
            [-0.77, 5.98],
            [3.38, 0.73],
          ].map(([x, breite]) => (
            <mesh key={x} position={[x, 1.51, 2.43]}>
              <boxGeometry args={[breite, 1.44, 0.12]} />
              <meshStandardMaterial color="#bbdfec" transparent opacity={0.17} depthWrite={false} />
            </mesh>
          ))}
          <Teil ort={[2.6, (schwelle + 0.32) / 2, 2.43]} mass={[0.79, schwelle - 0.32, 0.18]} farbe="#546778" />
          <Teil ort={[2.6, schwelle - 0.037, 2.65]} mass={[0.85, 0.074, 0.72]} farbe="#ffb138" />
          {!w.notfrei && (
            <Teil ort={[2.6, (schwelle + 2.23) / 2, 2.44]} mass={[0.79, 2.23 - schwelle, 0.11]} farbe="#ba422b" />
          )}
          <Punkt
            bau={bau}
            feld="notfrei"
            ort={[2.79, schwelle + 0.9, 2.12]}
            name="Notüberlauf öffnen"
            anzeige={w.notfrei ? "✓" : "×"}
            i={0}
          />
          <Griff
            bau={bau}
            feld="nothoehe"
            ort={[0.52, schwelle + 0.07, 2.55]}
            name="Schwelle heben"
            achse="hoch"
          />
          <Stauwasser bau={bau} />
        </>
      )}
    </>
  );
}

function Fensterregen({ bau, x }: { bau: Bau; x: number }) {
  const { teil, p } = bau;
  const { ist: w, station: s } = teil;
  const f = fensterprobe(teil);
  const ende = 1 + f.abstand * 0.024;
  const y = (z: number) => 2.23 - (z + 0.61) * Math.tan(grad(w.bankwinkel));
  const weg: Ort[] = [
    [x, 3.66, -0.28],
    [x, y(-0.28), -0.28],
  ];
  let fehler = true;
  if (f.richtung === "Wand") weg.push([x, y(-0.59), -0.59]);
  else if (f.richtung === "außen") {
    if (s > 0 && x && !gesetzt(w.endstuecke, x < 0 ? 0 : 1))
      weg.push([Math.sign(x) * 2.65, y(0.33), 0.33], [Math.sign(x) * 2.68, 1.8, 0.33]);
    else {
      weg.push([x, y(ende), ende]);
      fehler = s === 2 && !f.abstand;
      if (s === 2) weg.push([x, y(ende) - 0.32, ende + 0.05], [x, 0.15, ende + 0.05]);
      else fehler = false;
    }
  }
  return <Spur p={p} punkte={weg} fehler={fehler} />;
}

export function Fensterbank({ bau }: { bau: Bau }) {
  const { teil } = bau;
  const { station: s, ist: w } = teil;
  const winkel = grad(w.bankwinkel);
  const tiefe = (1.61 + (w.tropf ?? 0) * 0.024) / Math.cos(winkel);
  return (
    <>
      <Teil ort={[0, 0.8, -0.4]} mass={[7.25, 1.6, 2.8]} farbe="#e5c7a6" art="putz" />
      <Teil ort={[0, 3.04, -0.96]} mass={[5.7, 2.98, 0.66]} farbe="#e8e3d8" />
      {[-1, 1].map((side) => (
        <group key={side}>
          <Teil ort={[side * 3.19, 3.05, -0.4]} mass={[0.87, 2.9, 2.8]} farbe="#e2c29e" art="putz" />
          <Teil ort={[side * 1.35, 3.34, -0.6]} mass={[2.49, 1.97, 0.087]} farbe="#527e97" />
          <Teil ort={[side * 1.35, 3.34, -0.54]} mass={[2.28, 1.76, 0.046]} farbe="#a5d6e5" />
          <Teil ort={[side * 2.7, 0.98, 1.005]} mass={[0.032, 1.06, 0.023]} farbe="#ba976f" />
        </group>
      ))}
      <Teil ort={[0, 1.82, -0.19]} mass={[5.5, 0.58, 0.86]} farbe="#8c9ca2" />
      <group position={[0, 2.11, -0.61]} rotation-x={winkel}>
        <Teil ort={[0, 0, tiefe / 2]} mass={[5.42, 0.09, tiefe]} farbe="#b1c9cf" art="stahl" />
        <Teil ort={[0, -0.135, tiefe]} mass={[5.42, 0.34, 0.075]} farbe="#7594a6" />
        {s > 0 &&
          [-1, 1].map((x, i) => (
            <group key={i} position={[x * 2.64, 0, 0]}>
              {gesetzt(w.endstuecke, i) && (
                <Teil ort={[0, 0.17, tiefe / 2]} mass={[0.127, 0.34, tiefe]} farbe="#287976" />
              )}
              {s === 1 && (
                <Punkt
                  bau={bau}
                  feld="endstuecke"
                  i={i}
                  ort={[0, 0.48, tiefe * 0.64]}
                  name={i ? "Endstück rechts" : "Endstück links"}
                />
              )}
            </group>
          ))}
        {s === 0 && (
          <Griff bau={bau} feld="bankwinkel" ort={[0, -0.83, tiefe]} name="Vorderkante neigen" achse="runter" />
        )}
        {s === 2 && (
          <Griff
            bau={bau}
            feld="tropf"
            ort={[0, -0.88, tiefe + 0.09]}
            name="Tropfkante ausziehen"
            achse="runter"
          />
        )}
      </group>
      {[-2.15, 0, 2.15].map((x) => (
        <Fensterregen key={x} bau={bau} x={x} />
      ))}
    </>
  );
}
