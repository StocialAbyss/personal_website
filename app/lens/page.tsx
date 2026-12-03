import CollectionRows from "@/components/lens/CollectionRows";
import IrisStage from "@/components/lens/IrisStage";
import ScrollReveal from "@/components/ScrollReveal";
import { collections } from "@/content/collections";
import { playHeroShots } from "@/content/play-hero";

// "6 trips · 2022 – 2025 · Taiwan, Hong Kong, Chongqing, Qingyuan"
function summary() {
  const years = collections.map((c) => Number(c.date.slice(0, 4)));
  const places = [...new Set(collections.map((c) => c.place))];
  const span = Math.min(...years) === Math.max(...years) ? `${years[0]}` : `${Math.min(...years)} – ${Math.max(...years)}`;
  return `${collections.length} trips · ${span} · ${places.join(", ")}`;
}

export default function LensHome() {
  return (
    <main>
      <IrisStage shots={playHeroShots} subtitle={summary()} />
      <CollectionRows />
      <ScrollReveal />
    </main>
  );
}
