import type { Config } from "tailwindcss";

// Paleta de marca Propósito 180 — Digital Growth AI
// Los tokens de abajo leen variables CSS (ver globals.css), que cambian de
// valor según data-theme="light|dark" en <html>. Así el toggle de tema no
// requiere tocar ningún componente: solo cambian los valores detrás de
// bg-navy, text-ink, bg-teal, etc.
const withOpacity = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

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
          DEFAULT: withOpacity("--c-bg"),
          card: withOpacity("--c-card"),
          border: withOpacity("--c-border"),
        },
        night: {
          DEFAULT: "#0D1D2A",
          deep: "#0A1621",
        },
        teal: {
          DEFAULT: withOpacity("--c-teal"),
          light: withOpacity("--c-teal-light"),
          dark: withOpacity("--c-teal-dark"),
          bright: withOpacity("--c-teal-bright"),
        },
        ink: withOpacity("--c-ink"),
        muted: withOpacity("--c-muted"),
        unit1: withOpacity("--c-unit1"),
        unit2: withOpacity("--c-unit2"),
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
