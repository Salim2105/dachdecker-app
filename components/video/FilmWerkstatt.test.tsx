import { cleanup, render, fireEvent, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { PRAXIS_VIDEOS } from "@/lib/praxisVideoInhalte";
import { filmAuftrag, auswahlFuerFilm } from "@/lib/filmWerkstatt";
import FilmWerkstatt from "./FilmWerkstatt";

vi.mock("@/components/dach3d/DachBetrachter", () => ({
  DachBetrachter: ({ schritt, fehler }: { schritt: number; fehler?: boolean }) =>
    <div>{fehler ? "Fehleransicht" : "Modellstufe " + schritt}</div>,
}));
afterEach(cleanup);

it("verknüpft jeden aktiven Film mit dem richtigen Aufbau und lässt alle Schritte zu", () => {
  expect(PRAXIS_VIDEOS).toHaveLength(112);
  for (const film of PRAXIS_VIDEOS) {
    const ziel = filmAuftrag(film)!;
    expect(ziel,film.id).toBeTruthy();
    if (ziel.typ === "dach") {
      expect(ziel.form).toBe(film.form);
      expect(ziel.deckung).toBe(film.deckung);
      expect(ziel.detail.id).toBe(film.detailId);
    } else {
      expect(ziel.einheit.pfadId).toBe(film.pfadId);
      expect(ziel.einheit.slug).toBe(film.slug);
    }
    const schritte = ziel.schritte;
    expect(new Set(schritte.map(s => s.titel)).size,film.id).toBe(schritte.length);
    const sortiert = schritte.map((_, i) => i);
    for (const runde of [0,1,2]) {
      const wahl = auswahlFuerFilm(film.id, schritte.length, runde);
      expect(wahl).not.toEqual(sortiert);
      expect([...wahl].sort((a,b) => a-b)).toEqual(sortiert);
    }
  }
});

it("erhält den Stand beim Moduswechsel, zeigt Fehler und erlaubt eine neue Runde", () => {
  const film = PRAXIS_VIDEOS.find(v => v.typ === "dachdetail")!;
  const schritte = filmAuftrag(film)!.schritte;
  render(<FilmWerkstatt video={film}/>);
  const klick = (name:string) => fireEvent.click(screen.getByRole("button", { name: new RegExp(name, "i") }));
  const teile = () => Array.from(document.querySelectorAll("button")).filter(k => k.textContent?.startsWith("＋"));
  const schritt = (i: number) => fireEvent.click(teile().find(k => k.textContent === "＋" + schritte[i].titel)!);
  schritt(1);
  expect(screen.getByRole("status").textContent).toContain("später");
  schritt(0);
  klick("Mit Begleitung");
  expect(screen.getByRole("progressbar").getAttribute("value")).toBe("1");
  klick("Selbst probieren");
  for (let i=1;i<schritte.length;i++) schritt(i);
  expect(screen.getByRole("status").textContent).toContain("mit Begleitung");
  klick("Fehlerbild vergleichen");
  expect(screen.getByText("Fehleransicht")).toBeTruthy();
  klick("Erneut üben");
  expect(screen.getByRole("progressbar").getAttribute("value")).toBe("0");
  expect(teile()).toHaveLength(schritte.length);
});

it("zeigt auf beiden Ziegelpfaden die Zeichnung des Handgriffs", () => {
  for (const video of PRAXIS_VIDEOS.filter(v => v.typ === "handgriff")) {
    const { container, unmount } = render(<FilmWerkstatt video={video}/>);
    expect(container.querySelector("svg"),video.id).toBeTruthy();
    unmount();
  }
});
