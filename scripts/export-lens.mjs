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
// The camera settings (camera, shutter, aperture, ISO) are read from each
// original and kept in content/lens-photos.json for the lightbox readout.
// Nothing else from the camera data is kept, and the image files carry none.
//
//   npm run lens:export -- --meta-only
//
// refreshes just those settings without re-encoding any photos.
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

// Minimal EXIF reader: camera model, exposure time, f-number and ISO only.
function readExif(buf) {
  if (!buf) return null;
  const o = buf.indexOf("Exif\0\0") === 0 ? 6 : 0;
  const le = buf.toString("ascii", o, o + 2) === "II";
  const u16 = (i) => (le ? buf.readUInt16LE(o + i) : buf.readUInt16BE(o + i));
  const u32 = (i) => (le ? buf.readUInt32LE(o + i) : buf.readUInt32BE(o + i));
  const tags = (ifd) => {
    const found = {};
    const n = u16(ifd);
    for (let k = 0; k < n; k++) {
      const e = ifd + 2 + k * 12;
      const tag = u16(e), type = u16(e + 2), count = u32(e + 4), at = e + 8;
      if (type === 2) {
        const start = count > 4 ? u32(at) : at;
        found[tag] = buf.toString("ascii", o + start, o + start + count).replace(/\0+$/, "").trim();
      } else if (type === 5) found[tag] = u32(u32(at)) / u32(u32(at) + 4);
      else if (type === 3) found[tag] = u16(at);
      else if (type === 4) found[tag] = u32(at);
    }
    return found;
  };
  try {
    const ifd0 = tags(u32(4));
    const exif = ifd0[0x8769] ? tags(ifd0[0x8769]) : {};
    const t = exif[0x829a], f = exif[0x829d], iso = exif[0x8827];
    if (!t || !f) return null;
    return {
      camera: (ifd0[0x0110] || "").replace(/^COOLPIX /, ""),
      shutter: t >= 1 ? `${Math.round(t * 10) / 10}s` : `1/${Math.round(1 / t)}`,
      aperture: `F${f.toFixed(1)}`,
      iso: iso ?? null,
    };
  } catch {
    return null;
  }
}

async function cameraSettings(src) {
  return readExif((await sharp(src).metadata()).exif);
}

async function blur(buf) {
  const tiny = await sharp(buf).resize(16, 16, { fit: "inside" }).jpeg({ quality: 50 }).toBuffer();
  return `data:image/jpeg;base64,${tiny.toString("base64")}`;
}

const metaOnly = process.argv.includes("--meta-only");
const out = metaOnly ? JSON.parse(fs.readFileSync(path.join(ROOT, "content/lens-photos.json"), "utf8")) : {};

for (const [slug, c] of Object.entries(picks.collections)) {
  const dir = path.join(ROOT, "public/lens", slug);
  if (!metaOnly) {
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
    out[slug] = {};
  }
  for (const file of c.files) {
    const name = file.replace(/\.[^.]+$/, "").toLowerCase() + ".jpg";
    const src = path.join(picks.sourceRoot, c.folder, file);
    const settings = await cameraSettings(src);
    if (metaOnly) {
      if (out[slug]?.[name]) out[slug][name].settings = settings ?? undefined;
      console.log(`${slug}/${name}  ${settings ? Object.values(settings).join(" ") : "no settings"}`);
      continue;
    }
    const { data, info, quality } = await encode(src);
    fs.writeFileSync(path.join(dir, name), data);
    out[slug][name] = { src: `/lens/${slug}/${name}`, width: info.width, height: info.height, blurDataURL: await blur(data), settings: settings ?? undefined };
    console.log(`${slug}/${name}  ${info.width}x${info.height}  ${Math.round(data.length / 1024)}KB  q${quality}`);
  }
}

fs.writeFileSync(path.join(ROOT, "content/lens-photos.json"), JSON.stringify(out, null, 1) + "\n");
console.log("Wrote content/lens-photos.json");
