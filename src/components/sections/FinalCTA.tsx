import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 10 — Cierre fuerte. Único bloque oscuro del sitio además del footer
// (principio de diseño: fondos claros dominan, el oscuro se reserva para el cierre).
export function FinalCTA() {
  return (
    <section id="contacto" className="bg-night py-20 md:py-28">
      <div className="container text-center">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-bright">
            Conversación estratégica
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-3xl font-bold text-white md:text-4xl">
            Hagamos que tu próxima inversión digital tenga sentido comercial.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/60">
            Revisemos tu situación, identifiquemos oportunidades y definamos si Digital Growth AI
            es para tu empresa.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <Link href="/conversacion" className={buttonVariants({ size: "lg" })}>
              Agenda tu conversación estratégica sin costo
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-bright/30 bg-teal-bright/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-teal-bright">
              5 cupos iniciales · Incorporación hasta el 31/12/2026 · Inicio enero 2027
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
