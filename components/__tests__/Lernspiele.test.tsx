import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Lernspiele } from "@/components/lernspiele/Lernspiele";
import { getLernspiel } from "@/lib/lernspieleInhalte";
import { spielMusterAntwort } from "@/lib/lernspieleLogik";
import { ladeLernspielStand, neuerLernspielStand, pruefeSpielAuftrag, naechsterSpielAuftrag, speichereLernspielStand, spielStandKey } from "@/lib/lernspieleStand";
import { appStorage } from "@/lib/lernSpeicher";
import { aktiverBereich, WERKSTATT_NAV } from "@/lib/navigation";
import { letzterLernschritt } from "@/lib/lernFortsetzung";
import type { SpielBuehneProps } from "@/lib/lernspieleTypen";

vi.mock("@/components/lernspiele/SpielBuehne", () => ({
  SpielBuehne: (p: SpielBuehneProps) => <div aria-label="3D-Testbühne"><span>{p.variante.art}</span><button onClick={() => p.onAktion({ typ: "punkt", x: 0, y: 4 })}>Punkt auf Messfeld setzen</button></div>,
}));
vi.mock("@/components/useBearbeitungsSperre", () => ({ useBearbeitungsSperre: () => ({ status: "frei", fehler: "" }) }));

beforeEach(() => {
  appStorage.clear();
  window.history.replaceState(null, "", "/lernen/lf01/spiele");
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  Object.defineProperty(window, "matchMedia", { configurable: true, value: vi.fn(() => ({ matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() })) });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("LF1-Lernspiele ohne Umbau der App", () => {
  it("wechselt über direkte Spielhashes und erhält die getrennten Entwürfe", async () => {
    window.history.replaceState(null, "", "/lernen/lf01/spiele#lf01-plan");
    render(<Lernspiele lfId="lf01"/>);
    fireEvent.change(await screen.findByLabelText("Baukörperlänge"), { target: { value: "12.5" } });
    act(() => { window.history.pushState(null, "", "#lf01-kran"); window.dispatchEvent(new HashChangeEvent("hashchange")); });
    fireEvent.change(await screen.findByLabelText("Ausladung am Kran"), { target: { value: "16" } });
    act(() => { window.history.pushState(null, "", "#lf01-plan"); window.dispatchEvent(new HashChangeEvent("hashchange")); });
    expect((await screen.findByLabelText("Baukörperlänge") as HTMLInputElement).value).toBe("12.5");
    expect(Object.values(ladeLernspielStand("lf01-kran")!.antworten)[0].werte.radius).toBe("16");
  });
  it("öffnet den Katalog statt eines früheren Spiels und erhält alle16 Bereiche", () => {
    appStorage.setItem("lernwerkstatt-zuletzt-route", "/lernen/lf01/spiele#lf01-plan");
    render(<Lernspiele lfId="lf01"/>);
    expect(screen.getByRole("heading", { name: "Womit möchtest du anfangen?" })).toBeDefined();
    expect(screen.getAllByRole("button", { name: /Minuten · 3 Aufträge/ })).toHaveLength(5);
    expect(screen.queryByLabelText("3D-Testbühne")).toBeNull();
    expect(WERKSTATT_NAV).toHaveLength(16);
    expect(aktiverBereich("/lernen/lf01/spiele#lf01-plan")).toBe("/lernen");
  });

  it("erhält falsche und angefangene Rechenwerte beim Neuladen und stellt die Fortsetzung her", async () => {
    window.history.replaceState(null, "", "/lernen/lf01/spiele#lf01-plan");
    const ansicht = render(<Lernspiele lfId="lf01"/>);
    await screen.findByLabelText("Errechnete wirkliche Länge");
    fireEvent.change(screen.getByLabelText("Errechnete wirkliche Länge"), { target: { value: "6," } });
    fireEvent.change(screen.getByLabelText("Baukörperlänge"), { target: { value: "4.5" } });
    await waitFor(() => expect(ladeLernspielStand("lf01-plan")?.antworten["plan-1"].werte.wert).toBe("6,"));
    expect((screen.getByRole("button", { name: "Lösung prüfen" }) as HTMLButtonElement).disabled).toBe(true);
    const vorher = appStorage.getItem(spielStandKey("lf01-plan"));
    ansicht.unmount(); render(<Lernspiele lfId="lf01"/>);
    await screen.findByLabelText("Errechnete wirkliche Länge");
    expect((screen.getByLabelText("Errechnete wirkliche Länge") as HTMLInputElement).value).toBe("6,");
    expect((screen.getByLabelText("Baukörperlänge") as HTMLInputElement).value).toBe("4.5");
    expect(appStorage.getItem(spielStandKey("lf01-plan"))).toBe(vorher);
    expect(letzterLernschritt("/lernen/lf01/spiele#lf01-plan")).toMatchObject({ bereich: "Lernspiele · LF1", titel: getLernspiel("lf01-plan")!.titel });
  });

  it("lässt auch einen Radius außerhalb der Tabelle eingeben und klären", async () => {
    const d = getLernspiel("lf01-kran")!;
    const stand = neuerLernspielStand(d); stand.auftragIndex = 2;
    speichereLernspielStand(stand);
    window.history.replaceState(null, "", "/lernen/lf01/spiele#lf01-kran");
    render(<Lernspiele lfId="lf01"/>);
    await screen.findByLabelText("Ausladung am Kran");
    fireEvent.change(screen.getByLabelText("Ausladung am Kran"), { target: { value: "16" } });
    fireEvent.click(screen.getByRole("button", { name: "Erst klären" }));
    fireEvent.click(screen.getByRole("button", { name: "Lösung prüfen" }));
    await waitFor(() => expect(screen.getByRole("heading", { name: "Das passt zusammen." })).toBeDefined());
    expect(ladeLernspielStand(d.id)!.abgaben["kran-3"][0].ergebnis.richtig).toBe(true);
  });

  it("zeigt abgeschlossene Aufträge erneut und archiviert vor der Wiederholungsvariante", async () => {
    const d = getLernspiel("lf01-plan")!;
    let stand = neuerLernspielStand(d);
    for (let i = 0; i < 3; i++) {
      const a = d.auftraege[i];
      stand.antworten[a.id] = spielMusterAntwort(a.varianten[0]);
      stand = pruefeSpielAuftrag(stand); stand = naechsterSpielAuftrag(stand);
    }
    speichereLernspielStand(stand);
    const vorher = appStorage.getItem(spielStandKey(d.id));
    window.history.replaceState(null, "", "/lernen/lf01/spiele#lf01-plan");
    const ersteAnsicht = render(<Lernspiele lfId="lf01"/>);
    await screen.findByRole("heading", { name: "Drei Schritte weiter." });
    expect(screen.getByRole("heading", { name: "Drei Schritte weiter." })).toBeDefined();
    fireEvent.click(screen.getAllByRole("button", { name: "Ansehen" })[0]);
    expect(screen.getByLabelText("Errechnete wirkliche Länge")).toBeDefined();
    expect(screen.queryByRole("heading", { name: "Drei Schritte weiter." })).toBeNull();
    ersteAnsicht.unmount(); render(<Lernspiele lfId="lf01"/>);
    await screen.findByRole("button", { name: "Diese Übung wiederholen" });
    fireEvent.click(screen.getByRole("button", { name: "Diese Übung wiederholen" }));
    await waitFor(() => expect(screen.getByText("Wiederholungsvariante")).toBeDefined());
    expect((screen.getByLabelText("Errechnete wirkliche Länge") as HTMLInputElement).value).toBe("");
    expect(ladeLernspielStand(d.id)?.variante).toBe(1);
    expect(Object.keys(appStorage).filter(k => k.startsWith(spielStandKey(d.id) + "-archiv-")).some(k => appStorage.getItem(k) === vorher)).toBe(false);
    const archiv = Object.keys(appStorage).filter(k => k.startsWith(spielStandKey(d.id) + "-archiv-"));
    expect(archiv).toHaveLength(1);
    expect(JSON.parse(appStorage.getItem(archiv[0])!).abgaben).toEqual(stand.abgaben);
  });

  it("überschreibt beschädigte vorhandene Spielstände nicht", async () => {
    const raw = '{"version":42,"besondereDaten":"behalten"}';
    appStorage.setItem(spielStandKey("lf01-winkel"), raw);
    window.history.replaceState(null, "", "/lernen/lf01/spiele#lf01-winkel");
    render(<Lernspiele lfId="lf01"/>);
    await screen.findByRole("heading", { name: "Dein Spielstand bleibt erhalten." });
    expect(screen.getByRole("heading", { name: "Dein Spielstand bleibt erhalten." })).toBeDefined();
    expect(screen.getByRole("link", { name: /vollständige Sicherung/ })).toBeDefined();
    expect(appStorage.getItem(spielStandKey("lf01-winkel"))).toBe(raw);
  });
});

it("wechselt die Begleitung ohne Antwortverlust und erhält den Hilfevermerk bei Neustart und Neuladen", async () => {
  window.history.replaceState(null, "", "/lernen/lf01/spiele#lf01-plan");
  const ansicht = render(<Lernspiele lfId="lf01"/>);
  const feld = await screen.findByLabelText<HTMLInputElement>("Errechnete wirkliche Länge");
  fireEvent.change(feld, { target: { value: "6," } });
  const button = (name: string | RegExp) => screen.getByRole("button", { name });
  expect(ladeLernspielStand("lf01-plan")?.hilfen["plan-1"] ?? []).toEqual([]);
  fireEvent.click(button("Mit Begleitung"));
  expect(screen.getByText("So gehst du vor")).toBeDefined();
  fireEvent.click(button("Selbst probieren"));
  expect(screen.queryByText("So gehst du vor")).toBeNull();
  expect(feld.value).toBe("6,");
  fireEvent.click(button("Mit Begleitung"));
  fireEvent.click(button("Auftrag neu beginnen"));
  expect(feld.value).not.toBe("6,");
  fireEvent.click(button(/Rückgängig/));
  expect(feld.value).toBe("6,");
  ansicht.unmount();
  render(<Lernspiele lfId="lf01"/>);
  expect((await screen.findByLabelText<HTMLInputElement>("Errechnete wirkliche Länge")).value).toBe("6,");
  expect(button("Selbst probieren").getAttribute("aria-pressed")).toBe("true");
  expect(ladeLernspielStand("lf01-plan")?.hilfen["plan-1"]).toEqual(["begleitung"]);
});
