import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link preview for the Play pages: one of your photos with the greeting.
export const alt = "Hi, I'm Daryl. Part-time learner, part-time photographer.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/lens/taiwan-2025/dscf2685.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#000" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover", width: "100%", height: "100%" }} alt="" />
        <div style={{ position: "absolute", inset: 0, display: "flex", background: "linear-gradient(to top, rgba(0,0,0,.9), rgba(0,0,0,.25) 70%, rgba(0,0,0,.1))" }} />
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 64, display: "flex", flexDirection: "column", color: "#ecebe6" }}>
          <div style={{ fontSize: 96, letterSpacing: -2, lineHeight: 1 }}>Hi, I&apos;m Daryl.</div>
          <div style={{ marginTop: 18, fontSize: 40, opacity: 0.85 }}>Part-time learner, part-time photographer.</div>
        </div>
      </div>
    ),
    size,
  );
}
