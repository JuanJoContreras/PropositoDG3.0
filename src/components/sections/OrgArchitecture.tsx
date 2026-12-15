import { FadeIn } from "@/components/motion/FadeIn";

const digitalGrowth = ["Marketing digital", "Transformación digital", "IA y automatización", "CRM y analítica"];
const peopleCulture = ["Liderazgo", "Cultura organizacional", "Bienestar laboral", "Gestión del cambio"];

// Diferenciación de programas: Propósito 180 opera con dos unidades de
// negocio complementarias. Esta sección no reemplaza la línea
// organizacional existente (People & Culture), la amplía.
export function OrgArchitecture() {
  return (
    <section id="arquitectura" className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <div className="mx-auto max-w-md rounded-2xl border border-navy-border bg-navy-card p-6 text-center shadow-card">
            <p className="text-lg font-extrabold tracking-wide text-ink">PROPÓSITO 180</p>
            <p className="text-sm text-muted">Strategic Consulting</p>
          </div>

          <div className="mx-auto mt-5 grid max-w-3xl gap-5 md:grid-cols-2">
            <div className="rounded-2xl bg-unit1 p-6 text-center text-white">
              <p className="text-lg font-extrabold">Digital Growth AI</p>
              <p className="text-sm opacity-85">Negocio y tecnología</p>
            </div>
            <div className="rounded-2xl bg-unit2 p-6 text-center text-white">
              <p className="text-lg font-extrabold">People &amp; Culture</p>
              <p className="text-sm opacity-85">Personas y organización</p>
            </div>
          </div>

          <div className="mx-auto mt-5 grid max-w-3xl gap-5 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              {digitalGrowth.map((item) => (
                <div key={item} className="rounded-xl border border-navy-border bg-navy-card p-3.5 text-sm text-ink">
                  {item}
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              {peopleCulture.map((item) => (
                <div key={item} className="rounded-xl border border-navy-border bg-navy-card p-3.5 text-sm text-ink">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
