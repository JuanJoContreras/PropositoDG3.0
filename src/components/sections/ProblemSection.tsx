import { getProblems } from "@/lib/content";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 2 — Problema. 4 cards: 1 col en mobile, 2x2 en desktop.
export function ProblemSection() {
  const problems = getProblems();

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            El problema no es estar en internet. Es captar oportunidades,
            responder a tiempo y convertirlas en negocio.
          </h2>
        </FadeIn>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {problems.map((p, i) => (
            <FadeIn key={p.number} delay={i * 0.08}>
              <Card>
                <span className="text-sm font-bold text-teal-light">{p.number}</span>
                <CardTitle className="mt-2">{p.title}</CardTitle>
                <CardDescription>{p.description}</CardDescription>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
