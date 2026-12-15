import { FadeIn } from "@/components/motion/FadeIn";

const digitalGrowth = ["Marketing digital", "Transformación digital", "IA y automatización", "CRM y analítica"];
const peopleCulture = ["Liderazgo", "Cultura organizacional", "Bienestar laboral", "Gestión del cambio"];

// La arquitectura de marca dispone de dos unidades de negocio
// complementarias: Digital Growth AI (negocio y tecnología) y People &
// Culture (personas y organización) — no reemplaza la línea organizacional
// existente, la amplía.
export function OrgArchitecture() {
  return (
    <section id="arquitectura" className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <p className="text-xs font-semibold uppercase tracking-widest text-teal-light">
            Arquitectura de marca
          </p>
          <h2 className="mt-2 max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            Dos unidades de negocio complementarias
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Propósito 180 no reemplaza su línea organizacional: la amplía con un programa de
            negocio y tecnología.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative mt-10 rounded-2xl bg-night p-8 md:p-12">
            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto w-64 rounded-xl border border-white/10 bg-white/[0.06] py-4 text-center">
                <p className="text-base font-extrabold text-white">PROPÓSITO 180</p>
                <p className="text-xs text-white/50">Strategic Consulting</p>
              </div>

              {/* Conector: línea vertical + horizontal en T hacia las dos unidades */}
              <svg
                className="mx-auto block h-10 w-full max-w-[520px]"
                viewBox="0 0 520 40"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M260 0 V16 H130 V32 M260 16 H390 V32"
                  stroke="rgba(255,255,255,0.25)"
                  strokeWidth="2"
                  fill="none"
                />
              </svg>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="rounded-xl bg-teal py-6 text-center text-white">
                  <p className="text-lg font-extrabold">Digital Growth AI</p>
                  <p className="text-sm opacity-85">Negocio y tecnología</p>
                </div>
                <div className="rounded-xl bg-slate-600 py-6 text-center text-white">
                  <p className="text-lg font-extrabold">People &amp; Culture</p>
                  <p className="text-sm opacity-85">Personas y organización</p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 md:grid-cols-2">
                <div className="flex flex-col gap-2.5">
                  {digitalGrowth.map((item) => (
                    <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] py-3 text-center text-sm text-white/85">
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-2.5">
                  {peopleCulture.map((item) => (
                    <div key={item} className="rounded-lg border border-white/10 bg-white/[0.04] py-3 text-center text-sm text-white/85">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
