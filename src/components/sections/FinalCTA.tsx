import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 10 — Cierre fuerte. Fondo oscuro, CTA grande + urgencia de cupos.
export function FinalCTA() {
  return (
    <section id="contacto" className="border-t border-white/5 bg-navy-deep py-20 md:py-28">
      <div className="container text-center">
        <FadeIn>
          <h2 className="mx-auto max-w-2xl text-3xl font-bold text-ink md:text-4xl">
            Hagamos que tu próxima inversión digital tenga sentido comercial.
          </h2>
          <div className="mt-8 flex flex-col items-center gap-4">
            <Link href="/conversacion" className={buttonVariants({ size: "lg" })}>
              Agendar conversación estratégica sin costo
            </Link>
            <Badge>5 Cupos para Empresas 2027</Badge>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
