import type { Metadata, Viewport } from "next";

export const viewport: Viewport = { themeColor: "#0f0f0e" };

export const metadata: Metadata = {
  title: "Lens — Daryl Lai",
  description: "Travel photography by Daryl Lai, arranged as trip collections.",
  openGraph: {
    title: "Lens — Daryl Lai",
    description: "Travel photography by Daryl Lai, arranged as trip collections.",
    type: "website",
  },
};

export default function LensLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
