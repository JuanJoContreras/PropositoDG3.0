import { FadeIn } from "@/components/motion/FadeIn";
import { P180DigitalScore } from "./P180DigitalScore";
import { GrowthCalculator } from "./GrowthCalculator";

// Sección de demostradores tecnológicos: P180 Digital Score (autodiagnóstico)
// y el simulador de crecimiento comercial. Ambos son client components
// interactivos; el resto de la página se mantiene como Server Components.
export function DemoSection() {
  return (
    <section id="diagnostico" className="py-16 md:py-24">
      <div className="container flex flex-col gap-8">
        <FadeIn>
          <P180DigitalScore />
        </FadeIn>
        <FadeIn delay={0.1}>
          <GrowthCalculator />
        </FadeIn>
      </div>
    </section>
  );
}
