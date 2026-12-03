import { ImageResponse } from "next/og";

// Home-screen icon for iPhones: the same "DL" monogram as app/icon.svg.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0d1117", color: "#fff", fontSize: 84, fontWeight: 700, letterSpacing: -4 }}>
        DL
        <div style={{ width: 14, height: 14, borderRadius: 7, background: "#1f4fe0", marginLeft: 6, marginTop: 40 }} />
      </div>
    ),
    size,
  );
}
