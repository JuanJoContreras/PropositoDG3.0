import { getCaseStudies } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 7 — Casos de éxito.
// Importante: la cifra de ClaroGlass corresponde a COTIZACIONES generadas,
// no a ventas cerradas — así debe quedar siempre rotulado.
export function CaseStudies() {
  const cases = getCaseStudies();
  const [main, secondary] = cases;

  return (
    <section id="casos" className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">Casos de éxito</h2>
        </FadeIn>

        <div className="mt-10 grid gap-6 md:grid-cols-5">
          {main && (
            <FadeIn className="md:col-span-3">
              <div className="h-full rounded-2xl border border-teal/30 bg-navy-card p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-light">
                  Caso {main.client}
                </p>
                {main.metricValue && (
                  <p className="mt-4 text-4xl font-bold text-ink md:text-5xl">{main.metricValue}</p>
                )}
                {main.metricLabel && <p className="mt-1 text-sm text-muted">{main.metricLabel}</p>}
                <p className="mt-4 text-sm leading-relaxed text-muted">{main.description}</p>
              </div>
            </FadeIn>
          )}

          {secondary && (
            <FadeIn delay={0.1} className="md:col-span-2">
              <div className="h-full rounded-2xl border border-navy-border bg-navy-card p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  Caso {secondary.client}
                </p>
                <p className="mt-4 text-xl font-bold text-ink">{secondary.headline}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">{secondary.description}</p>
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
