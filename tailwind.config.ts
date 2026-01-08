import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "hsl(240 10% 3.9%)",
        card: "hsl(240 10% 6.5%)",
        border: "hsl(240 3.7% 15.9%)",
        text: "hsl(0 0% 98%)",
        muted: "hsl(240 5% 64.9%)",
        accent: "hsl(217 91% 60%)",
        accent2: "hsl(270 91% 65%)",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.35)",
      }
    },
  },
  plugins: [],
} satisfies Config;
