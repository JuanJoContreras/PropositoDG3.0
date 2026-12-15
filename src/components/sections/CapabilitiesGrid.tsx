import { SearchCheck, Megaphone, MousePointerClick, Bot, Filter, BarChart3 } from "lucide-react";
import { getCapabilities } from "@/lib/content";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion/FadeIn";

const icons = [SearchCheck, Megaphone, MousePointerClick, Bot, Filter, BarChart3];

// Sección 5 — Seis capacidades (seis pilares). Cada una lleva su propio <h3>.
export function CapabilitiesGrid() {
  const capabilities = getCapabilities();

  return (
    <section id="capacidades" className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            Seis pilares del programa
          </h2>
        </FadeIn>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c, i) => {
            const Icon = icons[i] ?? BarChart3;
            return (
              <FadeIn key={c.number} delay={i * 0.06}>
                <Card className="h-full">
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy">
                      <Icon className="h-5 w-5 text-teal" strokeWidth={2} />
                    </div>
                    <span className="text-sm font-bold text-teal-light">{c.number}</span>
                  </div>
                  <CardTitle as="h3" className="mt-4">
                    {c.title}
                  </CardTitle>
                  <CardDescription>{c.description}</CardDescription>
                </Card>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
