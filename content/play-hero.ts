// Photos that rotate in the Play hero's viewfinder, in order. The camera
// settings come from each original's camera data, via content/lens-photos.json
// (written by scripts/export-lens.mjs), so they are always the real ones.
import { collections, type CameraSettings, type LensPhoto } from "./collections";

const shots = [
  { collection: "taiwan-2025", file: "dscf2685.jpg" },
  { collection: "hong-kong-2023", file: "dscn3232.jpg" },
  { collection: "taiwan-2025", file: "dscf2321.jpg" },
  { collection: "qingyuan-2023", file: "dscn2979.jpg" },
  { collection: "taiwan-2022", file: "dscn1317.jpg" },
  { collection: "taiwan-2025", file: "dscf2495.jpg" },
];

export type PlayHeroShot = CameraSettings & { collection: string; photo: LensPhoto; collectionTitle: string };

export const playHeroShots: PlayHeroShot[] = shots.map(({ collection, file }) => {
  const c = collections.find((x) => x.slug === collection);
  const photo = c?.photos.find((p) => p.src.endsWith(`/${file}`));
  if (!c || !photo) throw new Error(`Play hero: ${collection}/${file} is not in content/collections.ts`);
  if (!photo.settings) throw new Error(`Play hero: ${collection}/${file} has no camera settings; run npm run lens:export -- --meta-only`);
  return { ...photo.settings, collection, photo, collectionTitle: c.title };
});
