import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { Fachvideos } from "./Fachvideos";
import { appStorage } from "@/lib/lernSpeicher";

const ziele = [{ id: "pythagoras", titel: "Sparrenlänge" }];

function katalog(einheitId: string) {
  const id = "a".repeat(24);
  const pfad = "/__lernvideo/mathe/" + id;
  return { version: 1, lernfeldId: "mathe", videos: [{
    id, einheitId, lernfeldId: "mathe", titel: "Dreieck", beschreibung: "Übung",
    kapitelId: null, dauer: 29, videopfad: pfad + ".mp4",
    vorschaubild: pfad + ".jpg", untertitelpfad: pfad + ".vtt",
  }] };
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Fachvideos", () => {
  it("fordert im Web keine privaten Kataloge an", () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const { container } = render(<Fachvideos fach="mathe" ziele={ziele} />);
    expect(fetch).not.toHaveBeenCalled();
    expect(container.innerHTML).toBe("");
  });

  it.each(["pythagoras", "../fremd"])("lädt erst nach Auswahl und verlinkt nur bekannte Lernziele (%s)", async id => {
    vi.stubGlobal("dachdeckerDesktop", { platform: "darwin" });
    const fetch = vi.fn(async () => ({ ok: true, json: async () => katalog(id) }));
    vi.stubGlobal("fetch", fetch);
    const { container } = render(<Fachvideos fach="mathe" ziele={ziele} />);
    await screen.findByText("Lernvideos");
    expect(fetch).toHaveBeenCalledWith("/__lernvideo/mathe/katalog.json", expect.any(Object));
    expect(container.querySelector("video")).toBeNull();
    const details = container.querySelector("details")!;
    details.open = true;
    fireEvent(details, new Event("toggle"));
    fireEvent.click(await screen.findByRole("button", { name: /Dreieck/ }));
    expect(container.querySelector("video")).not.toBeNull();
    expect(container.querySelector("a")?.getAttribute("href")).toBe(
      id === "pythagoras" ? "/grundlagen/mathe#pythagoras" : undefined
    );
  });

  it("filtert auch große Kataloge, ohne Player, Zuordnung und Kapitelnummern zu verändern", async () => {
    vi.stubGlobal("dachdeckerDesktop", { platform: "darwin" });
    const daten = katalog("pythagoras");
    const vorlage = daten.videos[0];
    daten.videos = Array.from({ length: 34 }, (_, index) => {
      const id = String(index + 1).padStart(24, "0");
      const pfad = "/__lernvideo/mathe/" + id;
      return {
        ...vorlage, id, titel: index === 1 ? "Dreieck zeichnen" : "Film " + (index + 1),
        beschreibung: index === 0 ? "Beispiel" : "Vertiefung · Dachdreieck mit Maßstab",
        videopfad: pfad + ".mp4", vorschaubild: pfad + ".jpg", untertitelpfad: pfad + ".vtt",
      };
    });
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true, json: async () => daten })));
    vi.spyOn(appStorage, "getItem").mockImplementation(key => {
      if (key === "lernvideo-stand-mathe-" + daten.videos[0].id) {
        return JSON.stringify({ position: 29, gesehen: [[0, 29]], abgeschlossen: true });
      }
      if (key === "lernvideo-stand-mathe-" + daten.videos[1].id) {
        return JSON.stringify({ position: 7, gesehen: [[0, 7]], abgeschlossen: false });
      }
      return null;
    });
    const { container } = render(<Fachvideos fach="mathe" ziele={ziele} />);
    await screen.findByText("Lernvideos");
    const details = container.querySelector("details")!;
    details.open = true;
    fireEvent(details, new Event("toggle"));
    const kurz = await screen.findByRole("list", { name: "Kurzfilme" });
    const lang = screen.getByRole("list", { name: "Vertiefung" });
    expect(lang.children).toHaveLength(33);
    fireEvent.click(within(kurz).getByRole("button"));
    const film = container.querySelector("video")!;
    expect(film.getAttribute("aria-label")).toBe("Film 1");
    const suche = screen.getByRole("searchbox");
    const status = screen.getByLabelText("Wiedergabestand");
    fireEvent.change(suche, { target: { value: "ZEICHNEN Maßstab Sparrenlänge" } });
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText(/Kapitel 02/)).toBeTruthy();
    expect(screen.getByText("Fortsetzen bei 0:07")).toBeTruthy();
    fireEvent.change(status, { target: { value: "angesehen" } });
    expect(screen.getByText("Kein passendes Video gefunden.")).toBeTruthy();
    expect(container.querySelector("video")).toBe(film);
    expect(screen.getByText("1 von 34 angesehen")).toBeTruthy();
    fireEvent.click(screen.getByText("Nächstes Kapitel"));
    expect(container.querySelector("video")?.getAttribute("aria-label")).toBe("Dreieck zeichnen");
    expect(container.querySelector("a")?.hash).toBe("#pythagoras");
    fireEvent.click(screen.getByText("Filter zurücksetzen"));
    expect(document.activeElement).toBe(suche);
    expect(screen.getAllByRole("listitem")).toHaveLength(34);
    fireEvent.change(status, { target: { value: "offen" } });
    expect(screen.getAllByRole("listitem")).toHaveLength(33);
    fireEvent.change(status, { target: { value: "fortsetzen" } });
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    fireEvent.change(screen.getByLabelText("Videoformat"), { target: { value: "Kurzfilme" } });
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    fireEvent.change(status, { target: { value: "angesehen" } });
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText("✓ Angesehen")).toBeTruthy();
  });
});
