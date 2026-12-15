import { getRoadmap } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 6 — Plan de 90 días. Timeline de 3 etapas.
export function Roadmap90Days() {
  const phases = getRoadmap();

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            90 días para pasar del plan a la ejecución
          </h2>
        </FadeIn>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {phases.map((phase, i) => (
            <FadeIn key={phase.month} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-navy-border bg-navy-card p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-light">
                  {phase.month}
                </p>
                <h3 className="mt-1 text-xl font-bold text-ink">{phase.title}</h3>
                <ul className="mt-4 space-y-2">
                  {phase.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-muted">
                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
