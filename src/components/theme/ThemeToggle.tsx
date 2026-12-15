"use client";

import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <div className="flex items-center gap-1.5 rounded-full border border-navy-border bg-navy-card p-1 text-xs font-semibold">
      <button
        onClick={() => theme !== "dark" && toggle()}
        className={
          "rounded-full px-3 py-1.5 transition-colors " +
          (theme === "dark" ? "bg-teal text-white" : "text-muted")
        }
      >
        Oscuro
      </button>
      <button
        onClick={() => theme !== "light" && toggle()}
        className={
          "rounded-full px-3 py-1.5 transition-colors " +
          (theme === "light" ? "bg-teal text-white" : "text-muted")
        }
      >
        Claro
      </button>
    </div>
  );
}
