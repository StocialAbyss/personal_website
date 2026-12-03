// Photos that rotate in the Play hero's viewfinder, in order. The settings
// are the real ones, read from each original file's camera data; if you swap
// a photo, read its settings from the original too rather than guessing.
import { collections, type LensPhoto } from "./collections";

type Shot = {
  collection: string;
  file: string;
  camera: string;
  shutter: string;
  aperture: string;
  iso: number;
};

const shots: Shot[] = [
  { collection: "taiwan-2025", file: "dscf2685.jpg", camera: "X-T30 II", shutter: "1/850", aperture: "F5.0", iso: 320 },
  { collection: "hong-kong-2023", file: "dscn3232.jpg", camera: "P900", shutter: "1/800", aperture: "F3.5", iso: 100 },
  { collection: "taiwan-2025", file: "dscf2321.jpg", camera: "X-T30 II", shutter: "1/800", aperture: "F8.0", iso: 1000 },
  { collection: "qingyuan-2023", file: "dscn2979.jpg", camera: "P900", shutter: "1/15", aperture: "F5.0", iso: 200 },
  { collection: "taiwan-2022", file: "dscn1317.jpg", camera: "P900", shutter: "1/80", aperture: "F4.0", iso: 100 },
  { collection: "taiwan-2025", file: "dscf2495.jpg", camera: "X-T30 II", shutter: "1/40", aperture: "F5.0", iso: 6400 },
];

export type PlayHeroShot = Omit<Shot, "file"> & { photo: LensPhoto; collectionTitle: string };

export const playHeroShots: PlayHeroShot[] = shots.map(({ file, ...shot }) => {
  const c = collections.find((x) => x.slug === shot.collection);
  const photo = c?.photos.find((p) => p.src.endsWith(`/${file}`));
  if (!c || !photo) throw new Error(`Play hero: ${shot.collection}/${file} is not in content/collections.ts`);
  return { ...shot, photo, collectionTitle: c.title };
});
