import type { Config } from "tailwindcss";

// Paleta de marca Propósito 180 — Digital Growth AI
// Navy (fondo principal) + Teal/Cyan (acento y CTA)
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
          DEFAULT: "#0D1B2A",
          deep: "#0A1420",
          card: "#142C3A",
          border: "#1F3B4D",
        },
        teal: {
          DEFAULT: "#00C9A7",
          light: "#51DCC8",
          dark: "#0E9E85",
        },
        ink: "#F3F8F8",
        muted: "#93AAB4",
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
