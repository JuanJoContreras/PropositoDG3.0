import { getCapabilities } from "@/lib/content";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 5 — Seis capacidades. Cada una lleva su propio <h3> (bueno para SEO de servicios).
export function CapabilitiesGrid() {
  const capabilities = getCapabilities();

  return (
    <section id="capacidades" className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            Seis capacidades. Un objetivo comercial.
          </h2>
        </FadeIn>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => (
            <FadeIn key={c.number} delay={i * 0.06}>
              <Card className="h-full">
                <span className="text-sm font-bold text-teal-light">{c.number}</span>
                <CardTitle as="h3" className="mt-2">
                  {c.title}
                </CardTitle>
                <CardDescription>{c.description}</CardDescription>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
