"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as T from "three";
import { gesetzt, grad, kaminprobe, reetprobe, reihe } from "@/lib/dachdetails";
import { Griff, Punkt, Rohr, Spur, Teil, Unterbau, Ziegel, stufe, type Bau, type Ort } from "./DetailWerkzeug";

const blech = "#9fc5ce";
const nockeZ = (i: number) => 0.67 - Math.floor(i / 2) * 0.82;

function Wasserweg({ bau, seite }: { bau: Bau; seite: -1 | 1 }) {
  const { p, teil } = bau;
  const k = kaminprobe(teil);
  const x = seite * 1.14;
  const fehlt = seite < 0 ? k.links : k.rechts;
  const punkte: Ort[] = [];
  if (teil.station === 2) {
    punkte.push(
      [seite * 0.2, 0.36 + teil.ist.ruecken * 0.065, -2.62],
      [seite * 0.2, 0.36 + teil.ist.ruecken * 0.065, -1.47],
    );
    if (k.stau) return <Spur p={p} punkte={punkte} fehler bis={0.5} />;
    punkte.push([x, 0.32, -1.33]);
  }
  if (teil.station > 0) {
    punkte.push([x, 0.32, -1.2]);
    if (fehlt !== undefined) {
      punkte.push([x, 0.28, nockeZ(fehlt) - 0.26], [x, 0.13, nockeZ(fehlt)]);
      return <Spur p={p} punkte={punkte} fehler bis={0.52 + 0.11 * (2 - Math.floor(fehlt / 2))} />;
    }
  }
  punkte.push([x, 0.29, 1.04], [seite * 0.93, 0.25, k.ende]);
  if (!k.zuKurz) punkte.push([seite * 0.93, 0.22, 2.77], [seite * 0.93, -0.25, 2.9]);
  return <Spur p={p} punkte={punkte} fehler={k.zuKurz} />;
}

export function Schornstein({ bau }: { bau: Bau }) {
  const { teil } = bau;
  const { ist: w, soll, station: s } = teil;
  const k = kaminprobe(teil);
  const anstieg = (w.ruecken ?? 0) * 0.065;
  return (
    <>
      <Unterbau />
      <group position={[0, 1.38, 0]} rotation-x={0.3}>
        {reihe(7).map((j) =>
          reihe(9).map((i) => {
            const z = (j - 3) * 0.775,
              x = (i - 4) * 0.83;
            return Math.abs(x) < 1.6 && Math.abs(z) < 1.5 ? null : (
              <Ziegel key={j * 9 + i} x={x} z={z} farbe={j % 2 ? "#cb6749" : "#bc5137"} />
            );
          }),
        )}
        <group rotation-x={-0.3}>
          <Teil ort={[0, 1.05, 0]} mass={[1.54, 2.8, 1.62]} farbe="#d4b597" art="moertel" />
          {reihe(8).map((i) =>
            reihe(2).map((j) => (
              <Teil
                key={2 * i + j}
                ort={[(j - 0.5) * 0.8, 0.26 + i * 0.29, 0]}
                mass={[0.773, 0.263, 1.66]}
                farbe={(i + j) % 2 ? "#b65c42" : "#a54c32"}
                art="ton"
              />
            )),
          )}
          <Teil ort={[0, 2.53, 0]} mass={[1.93, 0.19, 1.98]} farbe="#66717a" />
          <Teil ort={[0, 2.629, 0]} mass={[1.22, 0.04, 1.28]} farbe="#162633" />
        </group>
        <Teil ort={[0, 0.18, (k.ende + 0.78) / 2]} mass={[2.98, 0.064, k.ende - 0.78]} farbe={blech} art="stahl" />
        <Teil ort={[0, 0.43, 0.77]} mass={[2.1, 0.5, 0.058]} dreh={[-0.3, 0, 0]} farbe={blech} art="stahl" />
        {[-1, 1].map((side) => (
          <group key={side}>
            {reihe(7).map((i) => (
              <Teil
                key={i}
                ort={[side * 1.67, 0.24, 1.32 + i * 0.22]}
                mass={[0.18, 0.034, 0.03]}
                farbe="#fff3bf"
              />
            ))}
            <Teil
              ort={[side * 1.53, 0.245, 0.88 + soll.schuerze * 0.022]}
              mass={[0.49, 0.045, 0.054]}
              farbe="#ffbf31"
            />
            {s === 2 && (
              <>
                <Teil
                  ort={[side * 0.77, 0.225 + anstieg / 2, -1.31]}
                  mass={[1.57, 0.087, 0.92]}
                  dreh={[0, 0, -side * Math.atan(anstieg / 1.54)]}
                  farbe={blech}
                  art="stahl"
                />
                <Teil
                  ort={[side * 0.73, 0.47, -0.971]}
                  mass={[1.47, 0.5, 0.065]}
                  dreh={[-0.3, 0, 0]}
                  farbe={blech}
                />
              </>
            )}
          </group>
        ))}
        {s > 0 &&
          reihe(6).map((i) => {
            const x = i % 2 ? 1 : -1,
              z = nockeZ(i),
              h = 0.21 + Math.floor(i / 2) * 0.025;
            return (
              <group key={i} position={[x * 1.16, h, z]}>
                {gesetzt(w.nocken, i) ? (
                  <>
                    <Teil
                      ort={[0, 0, 0]}
                      mass={[0.72, 0.025, 0.97]}
                      farbe={i % 4 < 2 ? "#85acbd" : "#accdd4"}
                      art="stahl"
                    />
                    <Teil ort={[-x * 0.335, 0.23, 0]} mass={[0.05, 0.47, 0.97]} farbe={blech} art="stahl" />
                    <Teil ort={[0, 0.021, 0.45]} mass={[0.72, 0.029, 0.035]} farbe="#426d84" />
                  </>
                ) : (
                  <Teil ort={[0, -0.15, 0]} mass={[0.69, 0.035, 0.68]} farbe="#1b2c37" />
                )}
                {s === 1 && (
                  <Punkt
                    bau={bau}
                    feld="nocken"
                    i={i}
                    ort={[x * 1.12, 0.32, (1 - Math.floor(i / 2)) * 0.75]}
                    name={"Nocke " + (i + 1) + (x < 0 ? " links" : " rechts")}
                  />
                )}
              </group>
            );
          })}
        <Wasserweg bau={bau} seite={-1} />
        <Wasserweg bau={bau} seite={1} />
        {s === 0 && (
          <Griff bau={bau} feld="schuerze" name="Schürze ausziehen" ort={[0, 0.2, k.ende + 0.95]} achse="runter" />
        )}
        {s === 2 && (
          <Griff
            bau={bau}
            feld="ruecken"
            name="Gefälle am Rücken"
            ort={[2.34, 0.66 + anstieg, -1.45]}
            achse="hoch"
          />
        )}
      </group>
    </>
  );
}

const stroh = ["#e0b46a", "#cca052", "#f5d992", "#b98e42", "#e1bb6f"];
function Bund({ bau, i }: { bau: Bau; i: number }) {
  const { p, teil } = bau;
  const gruppe = useRef<T.Group>(null);
  const gewaehlt = gesetzt(teil.ist.bunde, i);
  const fehler = !gesetzt(teil.soll.bunde, i);
  const knick = fehler && i >= 2;
  useFrame(() => {
    if (gruppe.current)
      gruppe.current.position.y =
        0.4 + (gewaehlt ? 0.22 : 0) + 0.16 * Math.max(0, 1 - Math.abs(stufe(p) * 6 - i - 1));
  });
  return (
    <group ref={gruppe} position={[(i - 2) * 1.48, 0.4, 0]}>
      {reihe(13).map((j) => {
        const x = ((j % 7) - 3) * 0.121,
          y = Math.floor(j / 7) * 0.127;
        const farbe = fehler && !knick ? "#765035" : stroh[j % 5];
        return (
          <group key={j}>
            <Rohr a={[x, y, 1.89 + 0.08 * Math.sin(j)]} b={[x, y, -0.55]} r={0.063} farbe={farbe} />
            <Rohr
              a={[x, y, -0.55]}
              b={[x + (knick ? 0.47 : 0), y + (knick ? 0.36 : 0), knick ? -1.27 : -1.9 + 0.15 * Math.sin(j)]}
              r={0.056}
              farbe={farbe}
            />
          </group>
        );
      })}
      {[-0.25, 1.08].map((z) => (
        <Teil key={z} ort={[0, 0.06, z]} mass={[0.91, 0.29, 0.12]} farbe={gewaehlt ? "#139373" : "#784523"} />
      ))}
      <Punkt bau={bau} feld="bunde" i={i} ort={[0, 0.24, 2.38]} name={"Reetbund " + (i + 1)} />
    </group>
  );
}

function Bahn({ bau, i }: { bau: Bau; i: number }) {
  const { teil, p } = bau;
  const w = teil.ist,
    r = reetprobe(teil);
  const g = useRef<T.Group>(null);
  useFrame(() => {
    if (g.current)
      g.current.rotation.x = r.lose.includes(i) && teil.station === 2 ? -0.23 * Math.sin(Math.PI * stufe(p)) : 0;
  });
  return (
    <group position={[(i - 1) * 2.02, 0, 0]}>
      <group ref={g} position={[0, 0.1, -2.28]}>
        {[0, 1].map((j) => {
          const index = i + j * 3;
          return (
            <group key={j} position={[0, j === 0 ? 0.085 : 0, 1.15 + j * 2.15]} rotation-y={grad(w.halme ?? 0)}>
              {gesetzt(w.reet, index) && (
                <>
                  <Teil
                    ort={[0, r.dicke / 2, 0]}
                    mass={[1.86, r.dicke, 2.18]}
                    art="laengsholz"
                    farbe={stroh[index % 5]}
                  />
                  {reihe(17).map((k) => (
                    <Rohr
                      key={k}
                      a={[(k - 8) * 0.111, r.dicke, -1.1]}
                      b={[(k - 8) * 0.111, r.dicke, 1.1 + 0.055 * Math.sin(k * 3)]}
                      r={0.062}
                      farbe={stroh[k % 5]}
                    />
                  ))}
                </>
              )}
              {teil.station === 1 && (
                <Punkt
                  bau={bau}
                  feld="reet"
                  i={index}
                  ort={[0, r.dicke + 0.13, 0]}
                  name={"Reetfeld " + (index + 1)}
                />
              )}
            </group>
          );
        })}
      </group>
      {teil.station === 2 && (
        <>
          {gesetzt(w.bindung, i) &&
            [-0.84, 1.05].map(
              (z) =>
                gesetzt(w.reet, i + (z > 0 ? 3 : 0)) && (
                  <group key={z}>
                    <Teil
                      ort={[0, r.dicke + (z > 0 ? 0.19 : 0.275), z]}
                      mass={[1.99, 0.062, 0.1]}
                      farbe="#314653"
                    />
                  </group>
                ),
            )}
          <Punkt bau={bau} feld="bindung" i={i} ort={[0, r.dicke + 0.59, -1.3]} name={"Bindung " + (i + 1)} />
        </>
      )}
    </group>
  );
}

export function Reet({ bau }: { bau: Bau }) {
  const { teil } = bau;
  const { ist: w, station: s } = teil;
  const r = reetprobe(teil);
  if (s === 0)
    return (
      <>
        <Teil ort={[0, 0.145, 0]} mass={[7.95, 0.28, 5.1]} farbe="#6a4330" art="holz" />
        {reihe(5).map((i) => (
          <Bund key={i} i={i} bau={bau} />
        ))}
      </>
    );
  return (
    <>
      <Unterbau />
      <group position={[0, 1.38, 0]} rotation-x={0.3}>
        {reihe(6).map((i) => (
          <Teil key={i} ort={[0, 0.063, (i - 2.5) * 0.85]} mass={[6.54, 0.12, 0.19]} farbe="#a77240" art="holz" />
        ))}
        {reihe(3).map((i) => (
          <Bahn key={i} i={i} bau={bau} />
        ))}
        {s === 1 ? (
          <group position={[3.24, 0.11, 1.95]}>
            <Teil ort={[0, 0.54, 0]} mass={[0.15, 1.28, 0.17]} farbe="#ffc347" />
            <Teil ort={[0, r.dicke, 0]} mass={[0.69, 0.05, 0.22]} farbe="#ffe4a3" />
            <Griff
              bau={bau}
              feld="reetdicke"
              ort={[-0.36, r.dicke + 0.04, 1.18]}
              name="Deckdicke messen"
              achse="hoch"
            />
          </group>
        ) : (
          <>
            <Teil ort={[0, r.dicke + 0.34, 0.06]} mass={[0.048, 0.03, 4.76]} farbe="#ffde47" />
            <group position={[Math.sin(grad(w.halme)) * 2.2, r.dicke + 0.36, 2.24]} rotation-y={grad(w.halme)}>
              <Teil ort={[0, 0, 0]} mass={[1.21, 0.26, 0.45]} farbe="#7f441e" art="holz" />
              <Rohr a={[0, 0, 0]} b={[0, 0.1, 0.79]} r={0.097} farbe="#b87b42" />
              <Griff bau={bau} feld="halme" ort={[0, 0.06, 0.65]} name="Reet mit Klopfer ausrichten" />
            </group>
          </>
        )}
      </group>
    </>
  );
}
