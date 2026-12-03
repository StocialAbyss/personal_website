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
        surface: "var(--surface)",
        // Work constants (same values as the work tokens in globals.css)
        ink: "#0d1117",
        blue: "#1f4fe0",
      },
    },
  },
  plugins: [],
};

export default config;
