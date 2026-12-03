import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // Mode-aware colours (values live in app/globals.css per data-mode)
      colors: {
        canvas: "var(--canvas)",
        fg: "var(--fg)",
        "fg-muted": "var(--fg-muted)",
        line: "var(--line)",
        accent: "var(--accent)",
        "accent-fg": "var(--accent-fg)",
        // Brand constants for Work sections (same values as :root in globals.css)
        ink: "#141414",
        paper: "#f7f5ef",
        blue: "#3157ff",
        lime: "#d9ff62",
        pink: "#ffb6d6",
      },
    },
  },
  plugins: [],
};

export default config;
