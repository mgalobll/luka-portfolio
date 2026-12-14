import type { Config } from "tailwindcss";

// Colours resolve to CSS variables defined in app/globals.css, so a light theme
// is a single extra variable block there, not a config change.
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        surface: "var(--surface)",
        line: "var(--line)",
        text: "var(--text)",
        strong: "var(--text-strong)",
        dim: "var(--dim)",
        accent: "var(--accent)",
        "accent-hover": "var(--accent-hover)",
        ok: "var(--ok)",
      },
      fontFamily: {
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        display: ["var(--font-display)", "monospace"],
      },
      maxWidth: { page: "880px" },
    },
  },
  plugins: [],
} satisfies Config;
