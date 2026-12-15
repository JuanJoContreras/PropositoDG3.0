import type { Config } from "tailwindcss";

// Paleta de marca Propósito 180 — Digital Growth AI
// Base clara y luminosa (fondo off-white + cards blancas), acento teal.
// "navy" y "night" se mantienen como alias para no reescribir cada componente;
// solo Footer y FinalCTA usan "night" (el único bloque oscuro del sitio).
const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.25rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        navy: {
          DEFAULT: "#F8FAFC",
          card: "#FFFFFF",
          border: "#E2E8F0",
        },
        night: {
          DEFAULT: "#0D1D2A",
          deep: "#0A1621",
        },
        teal: {
          DEFAULT: "#0D9488",
          light: "#0F766E",
          dark: "#115E59",
          bright: "#14B8A6",
        },
        ink: "#0F172A",
        muted: "#475569",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 8px 24px -8px rgba(0,0,0,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;
