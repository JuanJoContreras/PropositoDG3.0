import { ThumbsDown, CheckCircle2, X, Check } from "lucide-react";
import { getComparisonRows } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 4 — Comparativa, en formato de tarjetas enfrentadas (no tabla):
// columna "Estar en internet" (enfoque tradicional, X rojas) vs. columna
// "Sistema Digital Growth AI" (enfoque estratégico, checks verdes).
export function ComparisonTable() {
  const rows = getComparisonRows();

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            El salto cualitativo: estar en internet vs. Digital Growth AI
          </h2>
        </FadeIn>

        <div className="mt-10 overflow-hidden rounded-2xl border border-navy-border">
          <div className="grid grid-cols-2">
            <div className="flex items-center gap-3 border-r border-navy-border bg-navy-card p-5">
              <ThumbsDown className="h-5 w-5 shrink-0 text-muted" />
              <div>
                <p className="text-sm font-bold text-ink md:text-base">Estar en Internet</p>
                <span className="mt-1 inline-block rounded-full bg-navy px-2.5 py-0.5 text-[11px] font-semibold text-muted">
                  Enfoque tradicional y pasivo
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3 bg-night p-5">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-teal-bright" />
              <div>
                <p className="text-sm font-bold text-white md:text-base">Sistema Digital Growth AI</p>
                <span className="mt-1 inline-block rounded-full bg-teal-bright/15 px-2.5 py-0.5 text-[11px] font-semibold text-teal-bright">
                  Enfoque estratégico e integrado
                </span>
              </div>
            </div>
          </div>

          {rows.map((row, i) => (
            <FadeIn key={row.dimension} delay={i * 0.05}>
              <div className="relative grid grid-cols-2 border-t border-navy-border">
                <span className="absolute left-3 top-3 z-10 rounded-full bg-navy px-2.5 py-0.5 text-[10px] font-bold text-muted md:left-4">
                  {String(i + 1).padStart(2, "0")} · {row.dimension}
                </span>
                <div className="flex items-start gap-2.5 border-r border-navy-border bg-navy-card p-5 pt-9">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <p className="text-sm text-muted">{row.before}</p>
                </div>
                <div className="flex items-start gap-2.5 bg-navy-card p-5 pt-9">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                  <p className="text-sm text-ink">{row.after}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
