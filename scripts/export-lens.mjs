// Export Lens photos from the edited originals into public/lens/<slug>/.
//
//   npm run lens:export
//
// Reads scripts/lens-picks.json (which files go in which collection), then for
// each photo: applies EXIF rotation, resizes to 2400px on the long edge, and
// writes a JPEG under ~500KB with ALL metadata removed (EXIF, GPS, camera
// serials). It also writes content/lens-photos.json with each photo's size and
// a tiny blur placeholder, which content/collections.ts reads.
//
// sharp ships with Next.js, so it needs no extra install.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const picks = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts/lens-picks.json"), "utf8"));
const LONG_EDGE = 2400;
const MAX_BYTES = 500 * 1024;

async function encode(src) {
  // No .withMetadata() call: sharp drops all metadata by default.
  const base = sharp(src, { failOn: "none" })
    .rotate()
    .resize({ width: LONG_EDGE, height: LONG_EDGE, fit: "inside", withoutEnlargement: true });
  for (let quality = 82; quality >= 50; quality -= 4) {
    const { data, info } = await base.clone().jpeg({ quality, mozjpeg: true, progressive: true }).toBuffer({ resolveWithObject: true });
    if (data.length <= MAX_BYTES || quality <= 50) return { data, info, quality };
  }
}

async function blur(buf) {
  const tiny = await sharp(buf).resize(16, 16, { fit: "inside" }).jpeg({ quality: 50 }).toBuffer();
  return `data:image/jpeg;base64,${tiny.toString("base64")}`;
}

const out = {};
for (const [slug, c] of Object.entries(picks.collections)) {
  const dir = path.join(ROOT, "public/lens", slug);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  out[slug] = {};
  for (const file of c.files) {
    const name = file.replace(/\.[^.]+$/, "").toLowerCase() + ".jpg";
    const { data, info, quality } = await encode(path.join(picks.sourceRoot, c.folder, file));
    fs.writeFileSync(path.join(dir, name), data);
    out[slug][name] = { src: `/lens/${slug}/${name}`, width: info.width, height: info.height, blurDataURL: await blur(data) };
    console.log(`${slug}/${name}  ${info.width}x${info.height}  ${Math.round(data.length / 1024)}KB  q${quality}`);
  }
}

fs.writeFileSync(path.join(ROOT, "content/lens-photos.json"), JSON.stringify(out, null, 1) + "\n");
console.log("Wrote content/lens-photos.json");
