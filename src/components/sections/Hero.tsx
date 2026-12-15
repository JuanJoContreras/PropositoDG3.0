import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 1 — Hero. Contiene el único <h1> de la página.
export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-28 md:pb-24">
      {/* Glow de fondo sutil, puramente decorativo */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-teal/10 blur-3xl"
      />
      <div className="container relative grid gap-12 md:grid-cols-2 md:items-center">
        <FadeIn>
          <Badge>5 Cupos para Empresas 2027</Badge>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-ink md:text-5xl lg:text-6xl">
            Digital Growth AI
            <span className="mt-2 block text-teal-light">
              Transformamos tecnología en oportunidades de negocio
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            90 días para captar clientes, digitalizar procesos y gestionar el
            crecimiento de tu pyme con inteligencia artificial.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link href="/conversacion" className={buttonVariants({ size: "lg" })}>
              Agendar conversación estratégica
            </Link>
            <a href="#casos" className={buttonVariants({ variant: "outline", size: "lg" })}>
              Ver casos de éxito
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          {/* Mockup de dashboard: placeholder con next/image real reemplazable */}
          <div className="rounded-2xl border border-navy-border bg-navy-card p-6 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-widest text-teal-light">
              Dashboard comercial
            </p>
            <div className="mt-4 flex items-end gap-2">
              <div className="text-3xl font-bold text-ink">21</div>
              <div className="pb-1 text-sm text-muted">/ 100 madurez digital</div>
            </div>
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-1/5 rounded-full bg-teal" />
            </div>
            <p className="mt-4 text-sm text-muted">
              Captación, CRM e IA conectados en un solo sistema de crecimiento.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
