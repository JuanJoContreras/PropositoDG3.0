import { getPillars } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 8 — Por qué Propósito 180. H2 + 4 H3 (los pilares).
export function WhyUs() {
  const pillars = getPillars();

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            Un socio que entiende tu negocio y ejecuta contigo
          </h2>
        </FadeIn>
        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {pillars.map((pillar, i) => (
            <FadeIn key={pillar.title} delay={i * 0.08}>
              <div className="rounded-2xl border border-navy-border bg-navy-card p-6">
                <h3 className="text-lg font-semibold text-ink">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
