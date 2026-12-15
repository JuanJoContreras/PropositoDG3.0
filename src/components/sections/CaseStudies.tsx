import { ServerCog, Globe2, ShieldCheck, Gauge } from "lucide-react";
import { getCaseStudies } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

const tags = ["Estrategia", "Ads", "Web", "CRM"];
const infraItems = [
  { icon: Globe2, label: "Infraestructura web", value: "100% operativa" },
  { icon: Gauge, label: "Migración de dominio", value: "Completada" },
  { icon: ServerCog, label: "Hosting", value: "Alta disponibilidad" },
  { icon: ShieldCheck, label: "Seguridad integral", value: "SSL & Firewall" },
];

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

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {main && (
            <FadeIn>
              <div className="h-full rounded-2xl border border-teal/30 bg-navy-card p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-light">
                  {main.client} / Estrategia comercial digital
                </p>
                <div className="mt-4 flex items-center gap-5">
                  <div>
                    {main.metricValue && (
                      <p className="text-4xl font-bold text-ink md:text-5xl">{main.metricValue}</p>
                    )}
                    <p className="mt-1 text-sm text-muted">{main.description}</p>
                  </div>
                  <svg width="72" height="72" viewBox="0 0 36 36" className="shrink-0" aria-hidden>
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="#E2E8F0" strokeWidth="5" />
                    <circle
                      cx="18" cy="18" r="15.5" fill="none" stroke="#0D9488" strokeWidth="5"
                      strokeDasharray="62 97" strokeLinecap="round" transform="rotate(-90 18 18)"
                    />
                    <circle
                      cx="18" cy="18" r="15.5" fill="none" stroke="#F0B429" strokeWidth="5"
                      strokeDasharray="22 97" strokeDashoffset="-62" strokeLinecap="round" transform="rotate(-90 18 18)"
                    />
                  </svg>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-navy-border px-3 py-1 text-xs font-semibold text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-xs text-muted">{main.metricLabel}. Indicador de cotizaciones, no ventas cerradas.</p>
              </div>
            </FadeIn>
          )}

          {secondary && (
            <FadeIn delay={0.1}>
              <div className="h-full rounded-2xl border border-navy-border bg-navy-card p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted">
                  {secondary.client} / Transformación digital
                </p>
                <p className="mt-4 text-xl font-bold text-ink">{secondary.headline}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {infraItems.map((item) => (
                    <div key={item.label} className="rounded-xl border border-navy-border p-3">
                      <item.icon className="h-4 w-4 text-teal" />
                      <p className="mt-2 text-[11px] text-muted">{item.label}</p>
                      <p className="text-sm font-bold text-ink">{item.value}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs text-muted">{secondary.description}</p>
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
