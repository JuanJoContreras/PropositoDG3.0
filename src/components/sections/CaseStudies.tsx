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

// Sparkline Q1–Q4 (evolución de cotizaciones generadas, trimestre a trimestre)
const sparkPoints = "0,26 20,22 40,16 60,14 80,6 100,2";

// Sección 7 — Casos de éxito, como panel oscuro con grilla (igual al brochure).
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

        <div
          className="mt-10 grid gap-6 rounded-2xl bg-night p-6 md:grid-cols-2 md:p-8"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          {main && (
            <FadeIn>
              <div className="h-full rounded-2xl border border-teal-bright/20 bg-white/[0.04] p-7">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-teal-bright">
                  {main.client} / Estrategia comercial digital
                </p>
                <div className="mt-4 flex items-center gap-5">
                  <div>
                    {main.metricValue && (
                      <p className="text-3xl font-bold text-white md:text-4xl">{main.metricValue}</p>
                    )}
                    <p className="mt-1 text-sm text-white/60">{main.description}</p>
                  </div>
                  <svg width="64" height="64" viewBox="0 0 36 36" className="shrink-0" aria-hidden>
                    <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="5" />
                    <circle
                      cx="18" cy="18" r="15.5" fill="none" stroke="#14B8A6" strokeWidth="5"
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
                      className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-white/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-wide text-white/40">
                  Q1–Q4 evolución
                </p>
                <svg viewBox="0 0 100 30" className="mt-2 h-8 w-full" preserveAspectRatio="none" aria-hidden>
                  <polyline points={sparkPoints} fill="none" stroke="#14B8A6" strokeWidth="2" />
                </svg>
                <p className="mt-4 text-xs text-white/40">
                  {main.metricLabel}. Indicador de cotizaciones, no ventas cerradas.
                </p>
              </div>
            </FadeIn>
          )}

          {secondary && (
            <FadeIn delay={0.1}>
              <div className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-white/50">
                  {secondary.client} / Transformación digital
                </p>
                <p className="mt-4 text-xl font-bold text-white">{secondary.headline}</p>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {infraItems.map((item) => (
                    <div key={item.label} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-teal-bright/15">
                        <item.icon className="h-3.5 w-3.5 text-teal-bright" />
                      </div>
                      <p className="mt-2 text-[11px] text-white/50">{item.label}</p>
                      <p className="text-sm font-bold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-xs text-white/40">{secondary.description}</p>
              </div>
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}
