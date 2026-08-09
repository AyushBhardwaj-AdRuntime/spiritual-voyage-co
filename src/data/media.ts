import haramArches from "@/assets/haram-arches.jpg.asset.json";
import haramQuranDawn from "@/assets/haram-quran-dawn.jpg.asset.json";
import heroLoop from "@/assets/hero-loop-v2.mp4.asset.json";
import heroPoster from "@/assets/hero-poster.jpg.asset.json";
import kabahClocktower from "@/assets/kabah-clocktower.jpg.asset.json";
import madinahDomes from "@/assets/madinah-domes.jpg.asset.json";
import madinahGate from "@/assets/madinah-gate.jpg.asset.json";

/** Real client-supplied media. Add more entries here as new photos arrive. */
export const media = {
  heroVideo: heroLoop.url,
  heroPoster: heroPoster.url,
  haramDawn: haramQuranDawn.url,
  haramArches: haramArches.url,
  kabah: kabahClocktower.url,
  madinahGate: madinahGate.url,
  madinahDomes: madinahDomes.url,
} as const;

/** Ordered pool used to fill gallery grids until every slot has its own photo. */
export const photoPool: string[] = [
  media.haramDawn,
  media.madinahGate,
  media.kabah,
  media.madinahDomes,
  media.haramArches,
];

/** Deterministic photo for a grid index. */
export function photoAt(index: number): string {
  return photoPool[index % photoPool.length]!;
}
