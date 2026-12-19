import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { FilmPaar, gruppiereFilme } from "./FilmPaar";
import { appStorage } from "@/lib/lernSpeicher";

const videos = ["a", "b"].map((rolle) => {
  const id = rolle.repeat(24),
    basis = "/__lernvideo/filmpaare/" + id;
  return {
    id,
    lernfeldId: "filmpaare",
    einheitId: "praxis:test",
    kapitelId: rolle,
    titel: "Film " + rolle,
    beschreibung: "Modell",
    dauer: 60,
    videopfad: basis + ".mp4",
    vorschaubild: basis + ".jpg",
    untertitelpfad: basis + ".vtt",
  };
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
it("weist fehlende oder doppelte Rollen zurück", () => {
  expect(() => gruppiereFilme(videos.slice(1))).toThrow(/Unvollständig/);
  expect(() => gruppiereFilme([...videos, ...videos])).toThrow(/Doppelte/);
  expect(gruppiereFilme([...videos].reverse()).get("praxis:test")?.a.id).toBe(videos[0].id);
});
it("ruft auf der Website keine privaten Daten ab", () => {
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);
  render(<FilmPaar bereich="praxis" ziel="test" versucht={false} />);
  expect(fetch).not.toHaveBeenCalled();
});
it("verknüpft Hilfe, Wiedergabestand und Abgabe mit genau der gewählten Aufgabe", async () => {
  vi.stubGlobal("dachdeckerDesktop", { platform: "darwin" });
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => ({ ok: true, json: async () => ({ version: 1, lernfeldId: "filmpaare", videos }) })),
  );
  const hilfe = vi.fn().mockReturnValueOnce(false).mockReturnValue(true);
  const props = { bereich: "praxis" as const, ziel: "test", onHilfe: hilfe };
  const { container, rerender } = render(<FilmPaar {...props} versucht={false} />);
  fireEvent.click(await screen.findByText("Lernvideos zum Thema"));
  const b = screen.getByText(/Als Lösungshilfe/);
  fireEvent.click(b);
  expect(screen.getByRole("alert")).toBeTruthy();
  expect(container.querySelector("video")).toBeNull();
  fireEvent.click(b);
  expect(hilfe).toHaveBeenLastCalledWith("video:" + videos[1].id);
  const video = container.querySelector("video")!;
  expect(video.getAttribute("src")).toBe(videos[1].videopfad);
  Object.defineProperty(video, "readyState", { value: 2 });
  fireEvent.play(video);
  video.currentTime = 14;
  fireEvent.pause(video);
  expect(JSON.parse(appStorage.getItem("lernvideo-stand-filmpaare-" + videos[1].id)!).position).toBe(14);
  expect(screen.getByText(/Weiter bei 0:14/)).toBeTruthy();
  rerender(<FilmPaar {...props} versucht />);
  expect(container.querySelector("video")).toBeNull();
  fireEvent.click(screen.getByText(/B · Fehleranalyse/));
  fireEvent.loadedMetadata(container.querySelector("video")!);
  expect(container.querySelector("video")?.currentTime).toBe(14);
  expect(hilfe).toHaveBeenCalledTimes(2);
  rerender(<FilmPaar {...props} ziel="anders" versucht={false} />);
  expect(container.querySelector("video")).toBeNull();
});
