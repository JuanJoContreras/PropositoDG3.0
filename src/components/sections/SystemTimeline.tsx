import { Target, Filter, Database, TrendingUp, ArrowRight } from "lucide-react";
import { getSystemSteps } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

const icons = [Target, Filter, Database, TrendingUp];

// Sección 3 — Sistema integrado, como panel oscuro autocontenido (igual al
// gráfico del brochure): 4 pasos conectados por flechas, el último (Resultados)
// retroalimenta al primero — ciclo continuo de aprendizaje y ajuste.
export function SystemTimeline() {
  const steps = getSystemSteps();
  const last = steps.length - 1;

  return (
    <section id="sistema" className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-light">
            Digital Growth AI
          </p>
          <h2 className="mt-2 max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            Un sistema de crecimiento integrado
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Digital Growth AI conecta la estrategia con la gestión comercial y
            los resultados.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div
            className="relative mt-10 overflow-hidden rounded-2xl bg-night p-8 md:p-10"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          >
            {/* Flecha de retroalimentación: de Resultados vuelve a Estrategia */}
            <svg
              className="pointer-events-none absolute left-[8%] right-[8%] top-3 hidden h-10 w-[84%] md:block"
              viewBox="0 0 800 40"
              fill="none"
              aria-hidden
            >
              <path
                d="M780 36 C 780 8, 20 8, 20 36"
                stroke="#14B8A6"
                strokeWidth="2"
                strokeDasharray="5 5"
                markerEnd="url(#arrow)"
              />
              <defs>
                <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                  <path d="M0,0 L8,4 L0,8 Z" fill="#14B8A6" />
                </marker>
              </defs>
            </svg>

            <ol className="relative grid gap-5 pt-6 md:grid-cols-4 md:gap-0">
              {steps.map((step, i) => {
                const Icon = icons[i] ?? Target;
                const highlighted = i === last;
                return (
                  <li key={step.number} className="relative flex md:items-stretch">
                    <div
                      className={
                        "flex-1 rounded-xl p-5 " +
                        (highlighted
                          ? "bg-gradient-to-br from-teal to-teal-bright text-white"
                          : "border border-white/10 bg-white/[0.04] text-white")
                      }
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={
                            "rounded-full px-2.5 py-0.5 text-xs font-extrabold " +
                            (highlighted ? "bg-black/20 text-white" : "bg-amber-400 text-night")
                          }
                        >
                          {step.number}
                        </span>
                        <Icon className={"h-5 w-5 " + (highlighted ? "text-white" : "text-teal-bright")} />
                      </div>
                      <h3 className="mt-3 text-base font-bold">{step.title}</h3>
                      <p className={"mt-1.5 text-sm leading-snug " + (highlighted ? "text-white/85" : "text-white/60")}>
                        {step.description}
                      </p>
                    </div>
                    {i < last && (
                      <ArrowRight className="mx-2 hidden h-5 w-5 shrink-0 self-center text-white/30 md:block" />
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
