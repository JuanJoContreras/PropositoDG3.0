import Link from "next/link";
import { Users } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 10 — Cierre fuerte. Único bloque oscuro del sitio además del footer
// (principio de diseño: fondos claros dominan, el oscuro se reserva para el cierre).
// El gráfico circular reemplaza la foto de equipo del brochure por un
// placeholder abstracto (sin reproducir fotografía de stock de terceros):
// reemplazar por la foto real del equipo cuando esté disponible.
export function FinalCTA() {
  return (
    <section id="contacto" className="bg-night py-20 md:py-28">
      <div className="container grid items-center gap-12 md:grid-cols-[1.2fr_1fr]">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-bright">
            Conversación estratégica
          </p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold text-white md:text-4xl">
            Hagamos que tu próxima inversión digital tenga sentido comercial.
          </h2>
          <p className="mt-4 max-w-xl text-white/60">
            Revisemos tu situación, identifiquemos oportunidades y definamos si Digital Growth AI
            es para tu empresa.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <Link href="/conversacion" className={buttonVariants({ size: "lg" })}>
              Agenda tu conversación estratégica sin costo
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="relative mx-auto flex h-64 w-64 items-center justify-center md:h-72 md:w-72">
            <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
              <circle cx="100" cy="100" r="92" fill="none" stroke="#F0B429" strokeWidth="2" strokeDasharray="4 6" />
              <circle cx="100" cy="100" r="78" fill="none" stroke="#14B8A6" strokeWidth="2" />
            </svg>
            <div className="flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-white/10 to-white/0 md:h-48 md:w-48">
              <Users className="h-12 w-12 text-white/30" />
            </div>
            <div className="absolute -bottom-4 -right-2 rounded-2xl bg-teal-bright px-5 py-4 text-night shadow-card md:right-0">
              <p className="text-3xl font-extrabold leading-none">05</p>
              <p className="text-[11px] font-bold uppercase leading-tight">
                Cupos para
                <br />
                Empresas
              </p>
              <p className="mt-2 text-[11px] leading-snug text-night/80">
                Incorporación hasta
                <br />
                31 de diciembre de 2026.
                <br />
                Inicio: enero 2027.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
