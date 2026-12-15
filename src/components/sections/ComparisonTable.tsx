import { getComparisonRows } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 4 — Comparativa. Tabla <table> semántica con scope en los <th>
// para accesibilidad (ARIA implícito). En mobile colapsa a cards apiladas.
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

        {/* Versión desktop: tabla semántica */}
        <div className="mt-10 hidden overflow-hidden rounded-2xl border border-navy-border md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Comparación entre presencia digital básica y el sistema Digital Growth AI
            </caption>
            <thead>
              <tr className="bg-navy-card">
                <th scope="col" className="p-4 text-sm font-semibold text-muted">
                  Dimensión
                </th>
                <th scope="col" className="p-4 text-sm font-semibold text-muted">
                  Estar en internet
                </th>
                <th scope="col" className="p-4 text-sm font-semibold text-teal-light">
                  Sistema Digital Growth AI
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.dimension} className="border-t border-navy-border">
                  <th scope="row" className="p-4 text-sm font-semibold text-ink">
                    {row.dimension}
                  </th>
                  <td className="p-4 text-sm text-muted">{row.before}</td>
                  <td className="p-4 text-sm text-ink">{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Versión mobile: cards apiladas con la misma información */}
        <div className="mt-10 grid gap-4 md:hidden">
          {rows.map((row, i) => (
            <FadeIn key={row.dimension} delay={i * 0.06}>
              <div className="rounded-2xl border border-navy-border bg-navy-card p-5">
                <p className="text-sm font-semibold text-ink">{row.dimension}</p>
                <p className="mt-3 text-xs uppercase tracking-wide text-muted">Estar en internet</p>
                <p className="text-sm text-muted">{row.before}</p>
                <p className="mt-3 text-xs uppercase tracking-wide text-teal-light">Digital Growth AI</p>
                <p className="text-sm text-ink">{row.after}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
