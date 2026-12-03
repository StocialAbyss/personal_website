import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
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
      </head>
      <body>
        <ModeSync />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
