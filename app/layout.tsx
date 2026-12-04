import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import ModeSync from "@/components/ModeSync";
import { modeBootScript } from "@/lib/mode";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://daryllaiwh.vercel.app"),
  title: "Daryl Lai — FinTech & Data Portfolio",
  description:
    "Portfolio of Daryl Lai, an Applied Computing (FinTech) undergraduate building data, machine learning, and cloud solutions in Singapore.",
  keywords: ["Daryl Lai", "FinTech", "Data Analytics", "Machine Learning", "Singapore"],
  authors: [{ name: "Daryl Lai Weng Hong" }],
  openGraph: {
    title: "Daryl Lai — FinTech & Data Portfolio",
    description: "Applied Computing (FinTech), data analytics, machine learning, and photography.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // data-mode is set before paint by modeBootScript and kept in sync by ModeSync.
    <html lang="en" data-mode="work" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeBootScript }} />
        <link rel="preload" href="/fonts/ibm-plex-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>
        <Intro />
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <ModeSync />
        <Navbar />
        <div id="content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
