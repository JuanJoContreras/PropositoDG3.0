"use client";

import { useState } from "react";
import Link from "next/link";
import { Zap, Gift, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/FadeIn";

const benefits = [
  { icon: Zap, title: "Respuesta rápida", description: "Menos de 24h hábiles" },
  { icon: Gift, title: "Diagnóstico sin costo", description: "Primera evaluación gratuita" },
  { icon: ShieldCheck, title: "Confidencial", description: "Tus datos están protegidos" },
];

const reasons = [
  "Captación y marketing",
  "Automatización con IA",
  "Ventas y CRM",
  "Experiencia digital",
  "Analítica y BI",
  "Otro",
];

// Sección previa al footer: inicia la conversación con un resumen de
// beneficios + un primer paso de calificación (el formulario completo
// vive en /conversacion).
export function FormSplit() {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (r: string) =>
    setSelected((s) => (s.includes(r) ? s.filter((x) => x !== r) : [...s, r]));

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <div className="grid overflow-hidden rounded-2xl shadow-card md:grid-cols-[1fr_1.3fr]">
            <div className="bg-navy border border-r-0 border-navy-border p-10">
              <h3 className="text-xl font-bold leading-snug text-ink">
                Conversemos sobre el crecimiento digital de tu empresa
              </h3>
              <p className="mt-3 text-sm text-muted">
                Cuéntanos tu desafío y te contactamos en menos de 24 horas hábiles.
              </p>
              <div className="mt-7 flex flex-col gap-5">
                {benefits.map((b) => (
                  <div key={b.title} className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-navy-card">
                      <b.icon className="h-4 w-4 text-teal" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{b.title}</p>
                      <p className="text-xs text-muted">{b.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-7 border-t border-navy-border pt-5 text-sm">
                <p className="text-xs text-muted">EMAIL</p>
                <p className="font-semibold text-ink">contacto@proposito180.cl</p>
              </div>
            </div>

            <div className="border border-navy-border bg-navy-card p-10">
              <div className="flex gap-2">
                <span className="h-1 flex-1 rounded-full bg-teal" />
                <span className="h-1 flex-1 rounded-full bg-navy-border" />
                <span className="h-1 flex-1 rounded-full bg-navy-border" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-ink">¿Qué necesitas resolver?</h3>
              <p className="mt-1 text-sm text-muted">Selecciona una o más áreas</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {reasons.map((r) => {
                  const active = selected.includes(r);
                  return (
                    <button
                      key={r}
                      type="button"
                      onClick={() => toggle(r)}
                      aria-pressed={active}
                      className={
                        "rounded-full border px-4 py-2 text-sm font-medium transition-colors " +
                        (active
                          ? "border-teal bg-teal text-white"
                          : "border-navy-border text-ink hover:border-teal")
                      }
                    >
                      {r}
                    </button>
                  );
                })}
              </div>
              <Link
                href={{ pathname: "/conversacion", query: selected.length ? { intereses: selected.join(",") } : undefined }}
                className={buttonVariants({ size: "lg" }) + " mt-9"}
              >
                Continuar →
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
