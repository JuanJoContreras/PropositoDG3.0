import { Target, Megaphone, Database, LineChart } from "lucide-react";
import { getSystemSteps } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

const icons = [Target, Megaphone, Database, LineChart];

// Sección 3 — Sistema integrado.
// Lista ordenada semántica (<ol>): ayuda a featured snippets.
// Vertical en mobile, horizontal en desktop (grid de 4 columnas). El último
// paso (Resultados) queda destacado en teal sólido, como cierre del flujo.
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

        <ol className="mt-12 grid gap-5 md:grid-cols-4">
          {steps.map((step, i) => {
            const Icon = icons[i] ?? Target;
            const highlighted = i === last;
            return (
              <FadeIn key={step.number} delay={i * 0.1}>
                <li
                  className={
                    "h-full rounded-2xl border-t-4 p-5 " +
                    (highlighted
                      ? "border-t-teal bg-teal text-white"
                      : "border-t-navy-border bg-navy-card border border-navy-border")
                  }
                >
                  <div
                    className={
                      "flex h-9 w-9 items-center justify-center rounded-lg " +
                      (highlighted ? "bg-black/15" : "bg-navy")
                    }
                  >
                    <Icon className={"h-4 w-4 " + (highlighted ? "text-white" : "text-teal")} />
                  </div>
                  <span
                    className={
                      "mt-3 block text-xs font-bold uppercase tracking-widest " +
                      (highlighted ? "text-white/80" : "text-teal-light")
                    }
                  >
                    {step.number}
                  </span>
                  <h3 className={"mt-1 text-base font-semibold " + (highlighted ? "text-white" : "text-ink")}>
                    {step.title}
                  </h3>
                  <p className={"mt-2 text-sm leading-relaxed " + (highlighted ? "text-white/80" : "text-muted")}>
                    {step.description}
                  </p>
                </li>
              </FadeIn>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
