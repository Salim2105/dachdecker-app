import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, waitFor } from "@testing-library/react";
import { PruefungsWerkstatt } from "@/components/pruefung/PruefungsWerkstatt";
import { appStorage } from "@/lib/lernSpeicher";
import { ladeFallVersuch } from "@/lib/fallVersuch";

beforeEach(() => {
  appStorage.clear();
  window.history.replaceState(null, "", "/pruefung");
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("hält die Fallsperre beim Reiterwechsel, verwahrt den Versuch und sperrt ein zweites Fenster", async () => {
  const aktiv = new Set<string>();
  const request = vi.fn(async (name: string, _options: unknown, callback: (lock: { name: string } | null) => Promise<void>) => {
    if (aktiv.has(name)) return callback(null);
    aktiv.add(name);
    try { await callback({ name }); } finally { aktiv.delete(name); }
  });
  vi.stubGlobal("navigator", { locks: { request } });

  const erstes = render(<PruefungsWerkstatt/>);
  const fall = await erstes.findByRole("button", { name: "Fall öffnen · Ziegeldach neu eindecken" });
  fireEvent.click(fall);
  await erstes.findByRole("navigation", { name: "Teilaufgaben" });
  const vorWechsel = ladeFallVersuch();
  expect(vorWechsel).toBeTruthy();
  fireEvent.click(erstes.getByRole("button", { name: "App-Musterläufe" }));
  await erstes.findAllByRole("button", { name: "Musterlauf starten" });
  expect(request).toHaveBeenCalledOnce();
  fireEvent.click(erstes.getByRole("button", { name: "Musterfälle" }));
  expect(erstes.getByRole("button", { name: "Fall öffnen · Ziegeldach neu eindecken" })).toBeDefined();
  expect(request).toHaveBeenCalledOnce();
  expect(ladeFallVersuch()).toEqual(vorWechsel);

  const zweites = render(<PruefungsWerkstatt/>);
  await zweites.findByText("In einem anderen Fenster geöffnet");
  expect(aktiv.size).toBe(1);
  erstes.unmount();
  await waitFor(() => expect(aktiv.size).toBe(0));
});
