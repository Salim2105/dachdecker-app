import { version } from "@/package.json";
import { LernstandWerkstatt } from "@/components/fortschritt/LernstandWerkstatt";
export const metadata = { title: "Lernstand und Sicherungen" };
export default function FortschrittPage() { return <><LernstandWerkstatt/><p className="mt-8 text-sm" style={{ color: "var(--text-muted)" }}>Dachdecker Academy · Version {version}</p></>; }
