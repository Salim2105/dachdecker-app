import Image from "next/image";
import { LernLink } from "@/components/LernLink";
import { lernspieleFuer } from "@/lib/lernspieleInhalte";
import css from "./KursWerkstatt.module.css";

/** One concrete workshop per vocational course. Remaining activities keep their individual entries. */
export function KursWerkstatt({ lf }: { lf: string }) {
  const spiele = lernspieleFuer(lf);
  const spiel = spiele.find(s => s.id === "lf07-regen") ?? spiele[0];
  if (!spiel) return null;
  const route = `/lernen/${lf}/spiele`;
  const bild = spiel.art === "praxis" ? "v4/" + spiel.lfId : "v1/" + spiel.art;
  return <section className={css.band} aria-label="Praktisch arbeiten">
    <div className={css.inhalt}>
      <div className={css.kopf}>
        <b><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2 22 7.5v9L12 22 2 16.5v-9zM2 7.5 12 13l10-5.5M12 13v9M7 5l10 5.25v4"/>
        </svg>3D-Werkstatt</b>
        <span>{spiel.auftraege.length} Aufträge · {spiel.minuten} Min.</span>
      </div>
      <h2>{spiel.titel}</h2>
      <p>{spiel.kurz}</p>
      <div className={css.aktionen}>
        <LernLink href={route + "#" + spiel.id}>Am Modell üben <span aria-hidden="true">→</span></LernLink>
        <LernLink href={route}>Alle Lernspiele</LernLink>
      </div>
    </div>
    <div className={css.bild} data-praxis={spiel.art === "praxis" || undefined}>
      <Image src={"/lernspiele/" + bild + ".webp"} alt="" width={570} height={588} unoptimized/>
    </div>
  </section>;
}
