import { getSystemSteps } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 3 — Sistema integrado.
// Lista ordenada semántica (<ol>): ayuda a featured snippets.
// Vertical en mobile, horizontal en desktop (grid de 4 columnas).
export function SystemTimeline() {
  const steps = getSystemSteps();

  return (
    <section id="sistema" className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            Un sistema de crecimiento integrado
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Digital Growth AI conecta la estrategia con la gestión comercial y
            los resultados.
          </p>
        </FadeIn>

        <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-4">
          {steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 0.1}>
              <li className="relative border-l border-navy-border pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-6">
                <span className="text-3xl font-bold text-teal-light">{step.number}</span>
                <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
              </li>
            </FadeIn>
          ))}
        </ol>
      </div>
    </section>
  );
}
