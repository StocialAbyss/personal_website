import type { Viewport } from "next";

export const viewport: Viewport = { themeColor: "#f7f5ef" };

export default function WorkLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
