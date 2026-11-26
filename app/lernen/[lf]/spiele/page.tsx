import { notFound } from "next/navigation";
import { getLernfeld } from "@/lib/content";
import { LERNSPIELE, lernspieleFuer } from "@/lib/lernspieleInhalte";
import { Lernspiele } from "@/components/lernspiele/Lernspiele";

export default async function LernspielPage({ params }: { params: Promise<{ lf: string }> }) {
  const { lf } = await params;
  if (!getLernfeld(lf) || !lernspieleFuer(lf).length) notFound();
  return <Lernspiele lfId={lf}/>;
}

export function generateStaticParams() {
  return [...new Set(LERNSPIELE.map(s => s.lfId))].map(lf => ({ lf }));
}
export const dynamicParams = false;
