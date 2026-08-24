import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7f5ef",
};

export const metadata: Metadata = {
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
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
