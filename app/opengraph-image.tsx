import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Link preview for the Work pages: the hero line and your photo.
export const alt = "Daryl Lai, an undergraduate at SIT studying Applied Computing (FinTech)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const photo = await readFile(join(process.cwd(), "public/portrait.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#f4f5f7", padding: "0 72px", gap: 64 }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 26, color: "#535b67", letterSpacing: 1 }}>DARYL LAI</div>
          <div style={{ display: "flex", flexWrap: "wrap", marginTop: 24, fontSize: 60, fontWeight: 700, lineHeight: 1.08, color: "#0d1117", letterSpacing: -2 }}>
            <span>I&apos;m Daryl, an undergraduate at SIT studying&nbsp;</span>
            <span style={{ color: "#1f4fe0" }}>Applied Computing (FinTech).</span>
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={300} height={450} style={{ objectFit: "cover", borderRadius: 24, border: "8px solid #fff" }} alt="" />
      </div>
    ),
    size,
  );
}
