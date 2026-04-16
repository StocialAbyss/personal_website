import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Daryl Lai — Data Analyst & Visual Storyteller",
  description:
    "Personal portfolio of Daryl Lai Weng Hong — aspiring data analyst and visual storyteller based in Singapore.",
  keywords: [
    "Daryl Lai",
    "Data Analyst",
    "Machine Learning",
    "Singapore",
    "Portfolio",
    "Photography",
  ],
  authors: [{ name: "Daryl Lai Weng Hong" }],
  openGraph: {
    title: "Daryl Lai — Data Analyst & Visual Storyteller",
    description:
      "Personal portfolio of Daryl Lai Weng Hong — aspiring data analyst and visual storyteller based in Singapore.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-paper text-ink font-dm antialiased">{children}</body>
    </html>
  );
}
