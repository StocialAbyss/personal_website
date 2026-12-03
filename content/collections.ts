// Lens collections. Edit titles, intros, alt text and captions here; layout
// code in components/lens and app/lens reads from this file.
//
// Photo files and sizes come from content/lens-photos.json, which
// `npm run lens:export` writes from scripts/lens-picks.json. To add or swap a
// photo: change the picks file, run the export, then add or update its entry
// below (file name is the original name, lower-case, as .jpg).
//
// DRAFT: every `intro` below was drafted for you. Rewrite them in your own
// words before publishing.
import lensPhotos from "./lens-photos.json";

export type LensPhoto = {
  src: string;
  width: number;
  height: number;
  blurDataURL: string;
  alt: string;
  /** Optional line shown under the photo in the lightbox. */
  caption?: string;
  /** Real camera settings, read from the original by scripts/export-lens.mjs. */
  settings?: CameraSettings;
};

export type CameraSettings = { camera: string; shutter: string; aperture: string; iso: number | null };

export type Collection = {
  slug: string;
  /** Shown large on cards and the collection page. */
  title: string;
  /** Country or city, shown with the date. */
  place: string;
  /** "YYYY-MM", from the camera dates. */
  date: string;
  intro: string;
  cover: LensPhoto;
  photos: LensPhoto[];
};

type PhotoEntry = { file: string; alt: string; caption?: string };
type CollectionEntry = Omit<Collection, "cover" | "photos"> & { cover: string; photos: PhotoEntry[] };

const entries: CollectionEntry[] = [
  {
    slug: "taiwan-2025",
    title: "Taipei & Sun Moon Lake",
    place: "Taiwan",
    date: "2025-05",
    intro:
      "Taipei, Sun Moon Lake and the old towns of Jiufen and Shifen. Low cloud over the lake, lanterns in the lanes, and Taipei 101 from sunset into blue hour.",
    cover: "dscf2791.jpg",
    photos: [
      { file: "dscf2211.jpg", alt: "A crowded night market street lit by shop signs" },
      { file: "dscf2302.jpg", alt: "Bamboo steamers of soup dumplings on a restaurant table" },
      { file: "dscf2321.jpg", alt: "Low cloud over a forested hill on Sun Moon Lake" },
      { file: "dscf2357.jpg", alt: "A small island in grey rain, seen past a lakeside railing" },
      { file: "dscf2375.jpg", alt: "A white cat sitting among potted plants by a bamboo wall" },
      { file: "dscf2409.jpg", alt: "A tall pagoda under an overcast sky" },
      { file: "dscf2422.jpg", alt: "A temple bell hanging from an eave, with cloud-covered mountains beyond" },
      { file: "dscf2495.jpg", alt: "The Red House in Ximending, a red-brick theatre lit up at night" },
      { file: "dscf2685.jpg", alt: "Taipei 101 in silhouette against a sunset sky of rippled cloud" },
      { file: "dscf2791.jpg", alt: "Taipei 101 lit blue at dusk, framed by dark rooftops and a street lamp" },
      { file: "dscf2854.jpg", alt: "A tabby cat stretched out on a step, looking at the camera" },
      { file: "dscf2954.jpg", alt: "A sky lantern rising between rooftops into white cloud" },
      { file: "dscf3007.jpg", alt: "Shifen Waterfall pouring over a wide rock ledge" },
      { file: "dscf3076.jpg", alt: "Red lanterns glowing along a narrow, crowded street in Jiufen" },
      { file: "dscf3078.jpg", alt: "Rows of lit lanterns seen from above over a tiled roof" },
      { file: "dscf3091.jpg", alt: "Tea being poured from a kettle over a clay teapot" },
      { file: "dscf3128.jpg", alt: "The north coast at dusk, with a small island on the horizon" },
    ],
  },
  {
    slug: "hong-kong-2024",
    title: "Hong Kong & Tai O",
    place: "Hong Kong",
    date: "2024-08",
    intro:
      "Hong Kong again, a year on: wet market streets, shop windows full of clocks, a few street cats, and the stilt houses of Tai O.",
    cover: "dscn5973.jpg",
    photos: [
      { file: "dscn5806.jpg", alt: "A pharmacy shopfront with a large blue and white sign" },
      { file: "dscn5826.jpg", alt: "A tabby kitten resting on a stone ledge" },
      { file: "dscn5832.jpg", alt: "A shop window packed with old signs, cameras and a taxi light" },
      { file: "dscn5841.jpg", alt: "A wall of cuckoo clocks under a painted landscape" },
      { file: "dscn5866.jpg", alt: "A narrow street seen from above, with a green tea-shop front" },
      { file: "dscn5879.jpg", alt: "People with umbrellas walking down a wet market street" },
      { file: "dscn5890.jpg", alt: "A cobbled lane curving uphill beside old street lamps" },
      { file: "dscn5918.jpg", alt: "A tan dog lying on a step, looking to one side" },
      { file: "dscn5927.jpg", alt: "A pink lotus flower in full bloom" },
      { file: "dscn5945.jpg", alt: "Islands and low cloud over the sea, seen from a hilltop" },
      { file: "dscn5955.jpg", alt: "A woman working at a seafood stall with tanks of live fish" },
      { file: "dscn5963.jpg", alt: "A white cat sitting beside a red fire hydrant pipe" },
      { file: "dscn5973.jpg", alt: "Stilt houses and moored boats along a creek in Tai O" },
      { file: "dscn5980.jpg", alt: "A small window set in a bright blue wall" },
    ],
  },
  {
    slug: "chongqing-2024",
    title: "Chongqing",
    place: "Chongqing",
    date: "2024-04",
    intro:
      "A city stacked on hillsides, with monorails between the towers. Hongyadong lit up at night, hazy sunsets over the river, and green gorges outside the city.",
    cover: "dscn4622.jpg",
    photos: [
      { file: "dscn4558.jpg", alt: "A monorail train passing through tower blocks on a hillside" },
      { file: "dscn4589.jpg", alt: "Two men resting on a wooden bench beside a planted bank" },
      { file: "dscn4608.jpg", alt: "The sun setting over a river, with the city skyline in haze" },
      { file: "dscn4620.jpg", alt: "A red sun hanging in haze above dark buildings" },
      { file: "dscn4622.jpg", alt: "The lit facade of Hongyadong, with its large red characters" },
      { file: "dscn4653.jpg", alt: "Hongyadong glowing gold at night above a street full of traffic" },
      { file: "dscn4747.jpg", alt: "A deep green gorge with sheer, plant-covered cliffs" },
      { file: "dscn4839.jpg", alt: "A waterfall falling past a mossy cliff" },
      { file: "dscn4858.jpg", alt: "A quiet lane hung with coloured prayer flags" },
      { file: "dscn4884.jpg", alt: "A blue street sign for Shancheng Lane, number 64, on a brick wall" },
      { file: "dscn4929.jpg", alt: "A white and black cat dozing on the ground" },
      { file: "dscn4978.jpg", alt: "Wooden houses stacked on a hillside among trees and tower blocks" },
      { file: "dscn5004.jpg", alt: "Silhouetted people under a wall of neon signs" },
    ],
  },
  {
    slug: "hong-kong-2023",
    title: "Central & Kowloon",
    place: "Hong Kong",
    date: "2023-04",
    intro:
      "Hong Kong for the first time: trams, the Star Ferry, neon at night, and old colonial buildings squeezed between the towers.",
    cover: "dscn3232.jpg",
    photos: [
      { file: "dscn3113.jpg", alt: "Light trails from traffic in front of a lit hotel at night" },
      { file: "dscn3116.jpg", alt: "A neon sign for a travel agency glowing on a dark street" },
      { file: "dscn3121.jpg", alt: "A narrow white building squeezed between glass towers" },
      { file: "dscn3123.jpg", alt: "A deep alley between buildings lined with air-conditioning units" },
      { file: "dscn3141.jpg", alt: "A sunny street junction in Central, with shoppers and signs" },
      { file: "dscn3201.jpg", alt: "The Peak Tram track climbing through dense green trees" },
      { file: "dscn3210.jpg", alt: "A green double-decker tram passing a colonnaded building" },
      { file: "dscn3213.jpg", alt: "A domed colonial building with a statue in front, below office towers" },
      { file: "dscn3232.jpg", alt: "A green and white Star Ferry crossing Victoria Harbour" },
      { file: "dscn3237.jpg", alt: "The red-brick clock tower in Tsim Sha Tsui" },
    ],
  },
  {
    slug: "qingyuan-2023",
    title: "Qingyuan",
    place: "Qingyuan",
    date: "2023-04",
    intro:
      "Grey, drizzly days in Qingyuan: mist on the lake, fields of crops, and a village feast that went on in the rain.",
    cover: "dscn2979.jpg",
    photos: [
      { file: "dscn2839.jpg", alt: "A long stone staircase between walls topped with palms" },
      { file: "dscn2840.jpg", alt: "A domed building at the end of a patterned courtyard path" },
      { file: "dscn2843.jpg", alt: "A still lake reflecting buildings in grey mist" },
      { file: "dscn2855.jpg", alt: "A courtyard seen through a star-shaped window lattice" },
      { file: "dscn2857.jpg", alt: "An arched doorway at the end of a tiled hall" },
      { file: "dscn2862.jpg", alt: "Red bougainvillea against a pale sky" },
      { file: "dscn2933.jpg", alt: "Ducks pecking around a cluttered farmyard" },
      { file: "dscn2962.jpg", alt: "Rows of green crops under a flat grey sky" },
      { file: "dscn2979.jpg", alt: "Mist drifting over a lake below a wooded shore" },
      { file: "dscn3002.jpg", alt: "A bonfire burning at night" },
      { file: "dscn3013.jpg", alt: "People with umbrellas gathered around smoke in the rain" },
      { file: "dscn3018.jpg", alt: "A woman carving a whole roast pig at a village feast" },
    ],
  },
  {
    slug: "taiwan-2022",
    title: "Taipei & Yehliu",
    place: "Taiwan",
    date: "2022-11",
    intro:
      "Taipei in the rain, the memorial halls, and a day up the north coast to the wind-carved rocks of Yehliu.",
    cover: "dscn1317.jpg",
    photos: [
      { file: "dscn1246.jpg", alt: "Shelves of dried goods in jars and packets at a market stall" },
      { file: "dscn1250.jpg", alt: "The Chiang Kai-shek Memorial Hall above its gardens" },
      { file: "dscn1272.jpg", alt: "The upturned red eaves of the National Theater, seen from below" },
      { file: "dscn1299.jpg", alt: "A harbour town seen past the rigging of an old ship" },
      { file: "dscn1317.jpg", alt: "Mushroom-shaped rocks along the shore at Yehliu" },
      { file: "dscn1331.jpg", alt: "The Queen's Head rock at Yehliu against a pale sky" },
      { file: "dscn1334.jpg", alt: "Waves breaking around a low rock" },
      { file: "dscn1340.jpg", alt: "The sea seen through a narrow gap between sandstone rocks" },
      { file: "dscn1388.jpg", alt: "Silver grass on a hillside, with cloud over the mountains" },
      { file: "dscn1392.jpg", alt: "A town spread across the valley below a ridge of silver grass" },
      { file: "dscn1411.jpg", alt: "Taipei 101 seen from its base, rising into cloud" },
      { file: "taiwan_20112022_-01.jpg", alt: "Red light trails on a wet road at night" },
      { file: "taiwan_20112022_-03.jpg", alt: "Neon shop signs reflected in a rain-soaked pavement" },
      { file: "taiwan_20112022_-13.jpg", alt: "A night heron standing on a rock at the edge of a pond" },
    ],
  },
];

type Exported = { src: string; width: number; height: number; blurDataURL: string; settings?: CameraSettings };
const exported = lensPhotos as Record<string, Record<string, Exported>>;

function photo(slug: string, entry: PhotoEntry): LensPhoto {
  const data = exported[slug]?.[entry.file];
  if (!data) throw new Error(`Lens photo ${slug}/${entry.file} is missing. Run npm run lens:export.`);
  return { ...data, alt: entry.alt, caption: entry.caption };
}

/** Newest first. */
export const collections: Collection[] = entries
  .map((c) => {
    const photos = c.photos.map((p) => photo(c.slug, p));
    const cover = photos.find((p) => p.src.endsWith(`/${c.cover}`));
    if (!cover) throw new Error(`Cover ${c.cover} is not one of ${c.slug}'s photos.`);
    return { ...c, cover, photos };
  })
  .sort((a, b) => b.date.localeCompare(a.date));

/** The full-screen photo at the top of /lens. */
export const lensHero = collections.find((c) => c.slug === "taiwan-2025")!.photos.find((p) => p.src.endsWith("/dscf2685.jpg"))!;

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

/** "Taiwan · May 2025", without repeating a place that is already the title. */
export function collectionMeta(c: Collection) {
  return c.title === c.place ? formatMonth(c.date) : `${c.place} · ${formatMonth(c.date)}`;
}

/** "May 2025" */
export function formatMonth(date: string) {
  const [y, m] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}
