"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as T from "three";
import { ANSCHLUSS, bauzustand, rohrboegen, teilWechsel } from "@/lib/lf07Montage";
import { rinnenGeometrie, type RinnenSituation } from "@/lib/lernspieleRinne";
import type { SpielPosition as Ort } from "@/lib/lernspieleTypen";
import type { PraxisProps } from "./PraxisSzenen";
import { fuehren, greifen, griffweg, handposition, type Halten } from "@/lib/lf07Zug";
import { RinnenGriff } from "./RinnenGriff";
import styles from "./RohrBedienung.module.css";

const metall = "#85b8c2",
  kupfer = "#df9456",
  stahl = "#294e63";

function Hülse({
  r,
  h,
  y = 0,
  farbe = metall,
  unten = r,
}: {
  r: number;
  h: number;
  y?: number;
  farbe?: string;
  unten?: number;
}) {
  return (
    <mesh position={[0, y, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[r, unten, h, 32, 1, true]} />
      <meshStandardMaterial color={farbe} metalness={0.53} roughness={0.29} side={T.DoubleSide} />
    </mesh>
  );
}
function Stutzen() {
  return (
    <>
      <Hülse r={0.223} unten={0.104} h={0.166} farbe={kupfer} />
      <Hülse r={0.232} h={0.038} y={0.078} farbe="#fec178" />
      <Hülse r={0.118} h={0.04} y={-0.075} farbe="#9c6138" />
      {[-1, 1].map((n) => (
        <mesh key={n} position={[n * 0.195, 0.096, 0]} rotation={[0, 0, n * 0.3]} castShadow>
          <boxGeometry args={[0.044, 0.088, 0.09]} />
          <meshStandardMaterial color={kupfer} />
        </mesh>
      ))}
    </>
  );
}
function Bogen({ punkte, mitte, oben }: { punkte: Ort[]; mitte: Ort; oben: boolean }) {
  const kurve = useMemo(
    () => new T.CatmullRomCurve3(punkte.map((q) => new T.Vector3(...q).sub(new T.Vector3(...mitte)))),
    [punkte, mitte],
  );
  const stoss = kurve.getPoint(0);
  const orientierung = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), kurve.getTangent(0));
  return (
    <>
      <mesh castShadow receiveShadow>
        <tubeGeometry args={[kurve, 32, 0.102, 24, false]} />
        <meshStandardMaterial
          color={oben ? "#9ac5ca" : metall}
          metalness={0.48}
          roughness={0.29}
          side={T.DoubleSide}
        />
      </mesh>
      <group position={stoss} quaternion={orientierung}>
        <Hülse h={0.052} r={0.117} farbe={stahl} />
        <Hülse h={0.012} r={0.119} y={0.014} farbe={kupfer} />
      </group>
    </>
  );
}
function Schelle({ wand }: { wand: number }) {
  return (
    <>
      <Hülse r={0.126} h={0.074} farbe={stahl} />
      <Hülse r={0.128} h={0.026} farbe="#758b96" />
      {[-1, 1].map((n) => (
        <group key={n} position={[n * 0.143, 0, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.072, 0.069, 0.024]} />
            <meshStandardMaterial color={stahl} />
          </mesh>
          <mesh position={[0, 0, 0.022]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.021, 0.021, 0.022, 6]} />
            <meshStandardMaterial color="#ffd89a" />
          </mesh>
        </group>
      ))}
      {wand > 0 && (
        <>
          <mesh position={[0, 0, -(0.12 + wand) / 2]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.026, 0.026, wand - 0.12, 10]} />
            <meshStandardMaterial color={stahl} />
          </mesh>
          <mesh position={[0, 0, -wand]}>
            <boxGeometry args={[0.15, 0.124, 0.04]} />
            <meshStandardMaterial color={stahl} />
          </mesh>
        </>
      )}
    </>
  );
}

type Flug = { von: T.Vector3; winkel: number; versatz: number; zeit: number };

function MontageTeil({
  ablage,
  ziel,
  drehung = 0,
  liegend = false,
  aktiv,
  sitzt,
  p,
  name,
  wechsel,
  children,
  laenge = 0,
}: {
  ablage: Ort;
  ziel: Ort;
  drehung?: number;
  liegend?: boolean;
  aktiv: boolean;
  sitzt: boolean;
  p: PraxisProps;
  name: string;
  wechsel: () => void;
  children: ReactNode;
  laenge?: number;
}) {
  const { camera, gl, invalidate } = useThree();
  const gruppe = useRef<T.Group>(null);
  const zug = useRef<Halten | null>(null);
  const flug = useRef<Flug | null>(null);
  const [heben, ziehe] = useState(false);
  const [imRing, markiere] = useState(false);
  const [verfehlt, vermerke] = useState(false);
  const drehen = liegend ? Math.PI / 2 : 0;
  const ort = sitzt ? ziel : ablage;
  const [x, y, z] = ziel;
  const soll = useMemo(() => new T.Vector3(x, y, z), [x, y, z]);
  const position = useRef(new T.Vector3(...ort));
  const winkel = useRef(sitzt ? drehung : drehen);
  const versatz = useRef(38);
  const vorher = useRef(sitzt);
  useEffect(() => {
    invalidate();
  }, [heben, sitzt, x, y, z, drehung, invalidate]);

  function startFlug() {
    flug.current = { von: position.current.clone(), winkel: winkel.current, versatz: versatz.current, zeit: 0 };
  }

  useFrame((_, dt) => {
    const g = gruppe.current;
    if (!g) return;
    const hand = zug.current;
    const nach = sitzt ? soll : new T.Vector3(...ablage);
    const grad = sitzt ? drehung : drehen;
    if (sitzt !== vorher.current) {
      if (!flug.current) startFlug();
      vorher.current = sitzt;
    }

    if (hand) {
      const { anteil } = griffweg(hand);
      const u = T.MathUtils.smoothstep(anteil, 0, 1);
      winkel.current = T.MathUtils.lerp(drehen, drehung, u);
      // Ein langes Rohr beim Aufrichten über der Ablage halten. Am
      // Anschluss bleibt der Rohrschnitt mit der Regenprobe identisch.
      const halbeHoehe = (Math.abs(Math.cos(winkel.current)) * laenge) / 2;
      const fuss = liegend ? halbeHoehe + 0.116 : ablage[1];
      const boden = Math.min(y, fuss + (liegend ? 0.1 * (1 - u) : 0));
      position.current.copy(handposition(hand, camera, boden, z));
      versatz.current = 38 * (1 - anteil);
    } else if (flug.current) {
      // Bei einem Fehlversuch vom tatsächlichen Loslasspunkt zurückkehren.
      const f = flug.current;
      f.zeit = p.reduziert ? 1 : Math.min(1, f.zeit + Math.min(0.11, dt) * 2.6);
      const u = T.MathUtils.smoothstep(f.zeit, 0, 1);
      const bogen = Math.sin(Math.PI * u) * Math.min(0.32, f.von.distanceTo(nach) * 0.16);
      position.current.lerpVectors(f.von, nach, u);
      position.current.y += bogen;
      position.current.z += bogen;
      winkel.current = T.MathUtils.lerp(f.winkel, grad, u);
      if (liegend && u < 1) {
        const hoehe = (Math.abs(Math.cos(winkel.current)) * laenge) / 2;
        position.current.y = Math.max(position.current.y, hoehe + (position.current.z > 1.8 ? 0.208 : 0.01));
      }
      versatz.current = T.MathUtils.lerp(f.versatz, 38, u);
      if (u >= 1) flug.current = null;
      else invalidate();
    } else {
      const faktor = p.reduziert ? 1 : 1 - Math.exp(-dt * 20);
      position.current.lerp(nach, faktor);
      winkel.current = T.MathUtils.lerp(winkel.current, grad, faktor);
      versatz.current = 38;
      if (position.current.distanceToSquared(nach) > 1e-8 || Math.abs(winkel.current - grad) > 0.0001)
        invalidate();
    }
    g.position.copy(position.current);
    g.rotation.z = winkel.current;
    g.updateWorldMatrix(true, true);
  }, -1);

  const projektion = (o: T.Object3D, c: T.Camera): [number, number] => {
    const v = new T.Vector3().setFromMatrixPosition(o.matrixWorld).project(c);
    return [((v.x + 1) * gl.domElement.clientWidth) / 2, ((1 - v.y) * gl.domElement.clientHeight) / 2];
  };
  function ende(id: number, abgabe = false) {
    const hand = zug.current;
    if (!hand || hand.id !== id) return;
    const { tippen, imRing } = griffweg(hand);
    zug.current = null;
    if (!tippen) startFlug();
    ziehe(false);
    markiere(false);
    vermerke(abgabe && !tippen && !imRing);
    if (abgabe && (tippen || imRing)) wechsel();
    invalidate();
  }
  return (
    <>
      <group ref={gruppe}>
        {children}
        {aktiv && (
          <Html
            center
            calculatePosition={(o, c) => {
              const [x, y] = projektion(o, c);
              return [x, y - versatz.current];
            }}
            zIndexRange={[8, 7]}
          >
            <button
              type="button"
              className={styles.griff}
              data-gezogen={heben}
              data-treffer={imRing}
              title={name}
              aria-label={name + " am Modell"}
              onClick={(e) => {
                if (e.detail === 0) {
                  vermerke(false);
                  wechsel();
                }
              }}
              onPointerDown={(e) => {
                if (!e.isPrimary || e.button !== 0 || zug.current) return;
                e.stopPropagation();
                flug.current = null;
                zug.current = greifen(
                  e.pointerId,
                  { x: e.clientX, y: e.clientY },
                  position.current,
                  soll,
                  camera,
                  gl.domElement.getBoundingClientRect(),
                );
                vermerke(false);
                e.currentTarget.setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                const hand = zug.current;
                if (!hand || e.pointerId !== hand.id) return;
                fuehren(hand, { x: e.clientX, y: e.clientY });
                const weg = griffweg(hand);
                ziehe(!weg.tippen);
                markiere(!weg.tippen && weg.imRing);
                invalidate();
              }}
              onPointerUp={(e) => {
                const hand = zug.current;
                if (!hand || e.pointerId !== hand.id) return;
                fuehren(hand, { x: e.clientX, y: e.clientY });
                ende(e.pointerId, true);
              }}
              onPointerCancel={(e) => ende(e.pointerId)}
              onLostPointerCapture={(e) => ende(e.pointerId)}
            >
              {heben ? (imRing ? "✓" : null) : verfehlt ? "↺" : "↑"}
            </button>
          </Html>
        )}
      </group>
      {aktiv && (
        <Html
          center
          position={ziel}
          calculatePosition={projektion}
          zIndexRange={[3, 2]}
          style={{ pointerEvents: "none" }}
        >
          <div className={styles.ziel} data-montageziel={name} data-treffer={imRing} aria-hidden="true" />
        </Html>
      )}
    </>
  );
}

export function RohrMontage({ p, s }: { p: PraxisProps; s: RinnenSituation }) {
  const m = s.montage!;
  const zustand = bauzustand(s);
  const { rand, rohrStart, ende, laenge, drehung } = rinnenGeometrie(s);
  const boegen = useMemo(() => rohrboegen(m.richtung,m.schwenk,m.ausladung), [m.richtung,m.schwenk,m.ausladung]);
  const bauen = p.variante.station === 6;
  const st = s.stutzen,
    h = rand(st);
  const teile = [zustand.oben, zustand.unten, zustand.rohr, ...zustand.schellen];
  const naechstes = teile.indexOf(false);
  const setzen = (feld: string, n: number) => p.onAktion({ typ: "wert", feld, wert: String(n) });
  const griff = (i: number) => ({
    aktiv: bauen && zustand.bereit && naechstes === i,
    sitzt: teile[i],
    p,
    name: ANSCHLUSS[i][Number(teile[i])],
    wechsel: () => setzen("bauteile", teilWechsel(m.teile, i)),
  });
  const amRohr = (u: number): Ort => [
    rohrStart[0] + u * (ende[0] - rohrStart[0]),
    rohrStart[1] + u * (ende[1] - rohrStart[1]),
    ende[2],
  ];
  const frei = p.variante.station === 5 && zustand.traeger && !zustand.stutzen && !m.achseOffen && (m.schnitt ?? 3) === 3 && !p.rinnenband;
  const bank = zustand.traeger ? 2.52 : 1.55;
  return (
    <>
      <mesh position={[0, 0.05, bank]} receiveShadow>
        <boxGeometry args={[6.65, 0.1, 1.22]} />
        <meshStandardMaterial color="#264c62" />
      </mesh>
      {[-2.15, -1.15, -0.15, 1.75, 2.5].map((x) => (
        <mesh key={x} position={[x, 0.106, bank]}>
          <boxGeometry args={[0.021, 0.009, 1.08]} />
          <meshStandardMaterial color="#7395aa" />
        </mesh>
      ))}
      <MontageTeil
        p={p}
        name={zustand.stutzen ? "Stutzen abnehmen" : "Stutzen ansetzen"}
        aktiv={frei}
        sitzt={zustand.stutzen}
        ablage={[-2.68, 0.197, bank]}
        ziel={[st, h - 0.4, 0]}
        drehung={s.auslauf ? 0 : Math.PI / 2}
        wechsel={() => setzen("ansetzen", Number(!m.angesetzt))}
      >
        <Stutzen />
      </MontageTeil>
      {m.mitRohr && (
        <>
          {[boegen.oben, boegen.unten].map((punkte, i) => {
            const mitte = punkte[2];
            return (
              <MontageTeil
                key={i}
                {...griff(i)}
                ablage={[-1.65 + i, 0.28, bank]}
                ziel={[st + mitte[0], h + mitte[1], mitte[2]]}
              >
                <Bogen punkte={punkte} mitte={mitte} oben={i === 0} />
              </MontageTeil>
            );
          })}
          <MontageTeil
            {...griff(2)}
            ablage={[0.8, 0.22, bank]}
            ziel={amRohr(0.5)}
            liegend
            laenge={laenge}
            drehung={drehung}
          >
            <Hülse h={laenge} r={0.102} />
            <Hülse h={0.09} r={0.116} y={laenge / 2 - 0.045} farbe={stahl} />
            <Hülse h={0.02} r={0.12} y={laenge / 2 - 0.035} farbe={kupfer} />
            <Hülse h={0.03} r={0.106} y={-laenge / 2 + 0.015} farbe={stahl} />
          </MontageTeil>
          {zustand.schellen.map((sitzt, i) => (
            <MontageTeil
              key={i}
              {...griff(3 + i)}
              ablage={[2.12 + i * 0.77, 0.138, bank]}
              ziel={amRohr(i ? 0.78 : 0.22)}
              drehung={drehung}
            >
              <Schelle wand={sitzt && m.richtung === 2 ? 0.7 + ende[2] : 0} />
            </MontageTeil>
          ))}
          <Anschluss s={s} />
          {bauen && zustand.rohr && (
            <RinnenGriff
              p={p}
              feld="rohr"
              achse={[Math.sin(drehung), -Math.cos(drehung), 0]}
              ort={ende}
              wert={s.rohr}
            />
          )}
        </>
      )}
    </>
  );
}

// Transparente Aufnahme macht auch einen zu langen Zuschnitt sichtbar.
function Anschluss({ s }: { s: RinnenSituation }) {
  const { ende, marke } = rinnenGeometrie(s);
  const zuLang =
    bauzustand(s).rohr && Math.hypot(ende[0] - marke[0], ende[2] - marke[2]) < 0.12 && ende[1] < marke[1] - 0.001;
  return (
    <group position={[marke[0], 0, marke[2]]}>
      <mesh position={[0, marke[1] / 2, 0]}>
        <cylinderGeometry args={[0.153, 0.153, marke[1], 32, 1, true]} />
        <meshStandardMaterial color="#206290" transparent opacity={0.48} side={T.DoubleSide} depthWrite={false} />
      </mesh>
      <Hülse h={0.06} r={0.166} y={marke[1] - 0.03} farbe="#165c8a" />
      {zuLang && (
        <mesh position={[0, (marke[1] + ende[1]) / 2, 0]}>
          <cylinderGeometry args={[0.16, 0.16, marke[1] - ende[1], 32]} />
          <meshBasicMaterial color="#ef562f" transparent opacity={0.78} />
        </mesh>
      )}
    </group>
  );
}
