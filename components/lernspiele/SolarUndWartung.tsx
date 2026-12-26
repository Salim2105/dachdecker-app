"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as T from "three";
import { gesetzt, grad, modulprobe, reihe, wartungsprobe } from "@/lib/dachdetails";
import { Griff, Punkt, Rohr, Spur, Teil, Unterbau, Ziegel, stufe, type Bau, type Ort } from "./DetailWerkzeug";

const xFeld = (i: number) => ((i % 3) - 1) * 2.12;
const zFeld = (i: number) => (Math.floor(i / 3) - 1) * 1.48;
const alu = "#b7c8ce";

function Haken({ bau, i, h }: { bau: Bau; i: number; h: number }) {
  const x = xFeld(i),
    z = zFeld(i);
  const { teil, p } = bau;
  const { ist: w, soll } = teil;
  const sitzt = gesetzt(soll.haken, i);
  return (
    <group position={[x, 0, z]}>
      {gesetzt(w.haken, i) && (
        <>
          <Teil ort={[0, 0.41, 0]} mass={[0.53, 0.1, 0.39]} farbe={sitzt ? alu : "#ef6c43"} />
          <Teil ort={[0, 0.42 + (h - 0.42) / 2, 0]} mass={[0.13, h - 0.42, 0.21]} farbe={alu} />
          <Teil ort={[0, h - 0.05, 0]} mass={[0.53, 0.1, 0.21]} farbe="#d0dce1" />
          <Rohr a={[0.18, 0.44, 0]} b={[0.18, 0.52, 0]} r={0.063} farbe="#344550" />
          {teil.station < 2 && (
            <Spur
              p={p}
              fehler={!sitzt}
              farbe="#f4b032"
              punkte={[
                [0.2, h + 0.82, 0],
                [0.2, h + 0.1, 0],
                [0, h, 0],
                [0, 0.49, 0],
              ]}
            />
          )}
        </>
      )}
      {teil.station === 0 && (
        <Punkt bau={bau} i={i} feld="haken" ort={[0.28, 0.62, z * 0.36 + 0.09]} name={"Dachhaken " + (i + 1)} />
      )}
    </group>
  );
}

function Modul({ bau, h }: { bau: Bau; h: number }) {
  const { p, teil } = bau;
  const { ist: w, soll } = teil;
  const phi = grad(w.modul),
    sonne = grad(soll.modul);
  const y = h + 0.29 + 1.48 * Math.sin(phi);
  const mitte: Ort = [0, y + 0.11, 0];
  const oben: Ort = [0, mitte[1] + 2.25 * Math.cos(sonne), 2.25 * Math.sin(sonne)];
  return (
    <>
      {[-2.12, 2.12].map((x) => (
        <group key={x}>
          {[-1, 1].map((side) => (
            <Rohr
              key={side}
              a={[0, h + 0.16, side * 1.48]}
              b={[0, y - side * 1.48 * Math.sin(phi) - 0.05, side * 1.48 * Math.cos(phi)]}
              r={0.071}
              farbe="#d9e3ea"
            />
          ))}
        </group>
      ))}
      <group position={[0, y, 0]} rotation-x={phi}>
        <Teil ort={[0, 0, 0]} mass={[5.61, 0.12, 3.21]} farbe="#adbbc5" />
        {reihe(40).map((i) => (
          <Teil
            key={i}
            ort={[((i % 8) - 3.5) * 0.686, 0.074, (Math.floor(i / 8) - 2) * 0.62]}
            mass={[0.658, 0.035, 0.595]}
            farbe={i % 3 ? "#143965" : "#1c4777"}
          />
        ))}
        <Rohr a={[0, 0.1, 0]} b={[0, 2.28, 0]} r={0.05} farbe="#21cbe5" />
        <Griff bau={bau} feld="modul" ort={[2.22, 0.39, -1.38]} name="Modul neigen" achse="hoch" />
      </group>
      <Rohr a={mitte} b={oben} r={0.032} farbe="#feb332" />
      <mesh position={oben}>
        <sphereGeometry args={[0.252, 20, 16]} />
        <meshBasicMaterial color="#ffc145" />
      </mesh>
      <Spur p={p} punkte={[oben, mitte]} farbe="#ffb02b" />
    </>
  );
}

export function Solar({ bau }: { bau: Bau }) {
  const { ist: w, station: s } = bau.teil;
  const h = 0.63 + (w.schiene ?? 22) * 0.012;
  const m = modulprobe(bau.teil);
  return (
    <>
      <Unterbau neigung={0} />
      <group position={[0, 1.38, 0]}>
        {[-2.12, 2.12].map((x) => (
          <Teil key={x} ort={[x, 0.21, 0]} mass={[0.49, 0.36, 5.46]} farbe="#da9e58" art="holz" />
        ))}
        {reihe(7).map((j) =>
          reihe(9).map((i) => {
            const x = (i - 4) * 0.83,
              z = (j - 3) * 0.775;
            if (Math.abs(Math.abs(x) - 2.12) < 0.5 && Math.abs(z) > 1.16 && Math.abs(z) < 2) return null;
            return (
              <group key={i + j * 9} position={[0, 0.44, 0]}>
                <Ziegel x={x} z={z} />
              </group>
            );
          }),
        )}
        {reihe(9).map((i) => (
          <Haken key={i} bau={bau} i={i} h={h} />
        ))}
        {s > 0 &&
          [-1, 1].map((side) => (
            <group key={side}>
              <Teil
                ort={[0, h + 0.084, side * 1.48]}
                mass={[6.14, 0.167, 0.25]}
                farbe={m.kontakt ? "#e95435" : alu}
              />
              <Teil ort={[0, h + 0.174, side * 1.48]} mass={[6.13, 0.018, 0.065]} farbe="#31465b" />
            </group>
          ))}
        {s === 1 && (
          <Griff bau={bau} feld="schiene" ort={[1.8, h + 0.18, 1.98]} name="Schienen anheben" achse="hoch" />
        )}
        {s === 2 && <Modul bau={bau} h={h} />}
      </group>
    </>
  );
}

function Deckstein({ bau, i }: { bau: Bau; i: number }) {
  const { p, teil } = bau;
  const { ist: w, soll, station: s } = teil;
  const kaputt = gesetzt(soll.schaden, i),
    neu = gesetzt(w.ersetzt, i),
    befund = gesetzt(w.schaden, i);
  const fehlt = kaputt && i === Math.floor(Math.log2(soll.schaden)) && !neu;
  const marke = useRef<T.Mesh>(null);
  useFrame(() => {
    if (marke.current)
      marke.current.visible = s < 2 && stufe(p) > 0 && Math.min(8, Math.floor(stufe(p) * 9)) === i;
  });
  const farbe = neu ? "#d67c52" : i % 3 === 0 ? "#ae5035" : "#bc5940";
  return (
    <group position={[xFeld(i), 0.047, zFeld(i) - 0.23]}>
      {!fehlt && (
        <>
          <Teil ort={[0, 0.08, 0]} mass={[2.09, 0.16, 1.45]} farbe={farbe} art="ton" />
          {[-0.95, 0.87].map((x) => (
            <Rohr key={x} a={[x, 0.149, -0.72]} b={[x, 0.149, 0.71]} r={0.093} farbe={farbe} />
          ))}
          {kaputt &&
            !neu &&
            [-1, 1].map((side) => (
              <group key={side} position={[0.61 * side, 0.17, 0]}>
                {reihe(3).map((j) => (
                  <Teil
                    key={j}
                    ort={[(j % 2) * 0.092, 0.008, (j - 1) * 0.43]}
                    mass={[0.069, 0.037, 0.57]}
                    dreh={[0, j % 2 ? 0.56 : -0.56, 0]}
                    farbe="#1e1a1b"
                  />
                ))}
                <Teil ort={[0.065, 0.017, 0.41]} mass={[0.026, 0.03, 0.49]} dreh={[0, -0.56, 0]} farbe="#f4ce98" />
              </group>
            ))}
          {neu && <Teil ort={[0, 0.18, 0.51]} mass={[0.94, 0.04, 0.098]} farbe="#fff0c7" />}
        </>
      )}
      {s === 1 && befund && <Teil ort={[0, 0.213, -0.58]} mass={[1.87, 0.038, 0.12]} farbe="#ffe150" />}
      <mesh ref={marke} visible={false} position={[0, 0.29, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.61, 0.055, 8, 24]} />
        <meshBasicMaterial color="#ffd360" />
      </mesh>
      {s < 2 && (
        <Punkt
          bau={bau}
          feld={s === 0 ? "schaden" : "ersetzt"}
          i={i}
          ort={[-0.02, 0.37, 0.35]}
          name={(s === 0 ? "Schaden markieren " : "Ziegel ersetzen ") + (i + 1)}
        />
      )}
    </group>
  );
}

function Rinnenweg({ bau, i }: { bau: Bau; i: number }) {
  const { teil, p } = bau;
  const d = wartungsprobe(teil);
  const offen = d.bahn(i),
    laub = d.sperre(i),
    x = xFeld(i);
  const punkte: Ort[] = [[x, 0.39, -2.61]];
  if (offen !== undefined) punkte.push([x, 0.34, zFeld(offen) - 0.49], [x, 0.18, zFeld(offen) - 0.23]);
  else {
    punkte.push([x, 0.34, 1.98], [x, 0.24, 2.32], [x, 0.18, 2.44]);
    if (laub !== undefined) punkte.push([xFeld(laub), 0.17, 2.44]);
    else punkte.push([3.23, 0.1, 2.44], [3.23, -0.33, 2.44]);
  }
  return <Spur p={p} punkte={punkte} fehler={offen !== undefined || laub !== undefined} />;
}

export function Wartung({ bau }: { bau: Bau }) {
  const { teil } = bau;
  const w = teil.ist;
  return (
    <>
      <Unterbau />
      <group position={[0, 1.38, 0]} rotation-x={0.3}>
        {reihe(9).map((i) => (
          <Deckstein key={i} bau={bau} i={i} />
        ))}
        <Teil ort={[0, 0.054, 2.44]} mass={[6.83, 0.08, 0.51]} farbe={alu} />
        {[-1, 1].map((side) => (
          <Teil key={side} ort={[0, 0.142, 2.44 + side * 0.25]} mass={[6.83, 0.23, 0.053]} farbe="#728e9c" />
        ))}
        <Rohr a={[3.23, 0.12, 2.44]} b={[3.23, -0.64, 2.44]} r={0.19} farbe="#586c76" />
        {teil.station === 2 &&
          reihe(3).map((i) => (
            <group key={i}>
              <Rinnenweg bau={bau} i={i} />
              {gesetzt(w.wartung, i) &&
                reihe(12).map((j) => (
                  <mesh
                    key={j}
                    position={[
                      xFeld(i) + (j - 6) * 0.136,
                      0.23 + 0.08 * Math.sin(j),
                      2.44 + 0.09 * Math.sin(j * 23),
                    ]}
                    scale={[0.17, 0.071, 0.11]}
                    rotation-z={Math.sin(j)}
                  >
                    <sphereGeometry args={[1, 8, 5]} />
                    <meshStandardMaterial color={["#a45419", "#da9023", "#717930"][j % 3]} />
                  </mesh>
                ))}
              <Punkt
                bau={bau}
                feld="wartung"
                i={i}
                ort={[xFeld(i), 0.16, 3.55]}
                name={"Rinne Abschnitt " + (i + 1)}
              />
            </group>
          ))}
      </group>
    </>
  );
}
