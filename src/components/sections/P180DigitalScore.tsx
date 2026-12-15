"use client";

import { useMemo, useState } from "react";

const categories = [
  { key: "presencia", label: "Presencia digital y página web" },
  { key: "captacion", label: "Captación de clientes online" },
  { key: "crm", label: "Gestión comercial y CRM" },
  { key: "automatizacion", label: "Automatización de procesos" },
  { key: "ia", label: "Uso de inteligencia artificial" },
] as const;

type Key = (typeof categories)[number]["key"];

const initial: Record<Key, number> = {
  presencia: 2,
  captacion: 1,
  crm: 1,
  automatizacion: 0,
  ia: 1,
};

function maturityLabel(score: number) {
  if (score < 30) return "Madurez inicial";
  if (score < 60) return "Madurez en desarrollo";
  if (score < 85) return "Madurez avanzada";
  return "Madurez consolidada";
}

// Demostrador tecnológico: el visitante ajusta su propio nivel en cada
// categoría (0–4) y ve su puntaje de madurez digital en tiempo real.
// Instrumento propio de Propósito 180 — no es una certificación oficial.
export function P180DigitalScore() {
  const [values, setValues] = useState<Record<Key, number>>(initial);

  const total = useMemo(() => {
    const sum = Object.values(values).reduce((a, b) => a + b, 0);
    return Math.round((sum / (categories.length * 4)) * 100);
  }, [values]);

  return (
    <div className="grid gap-6 rounded-2xl border border-navy-border bg-navy-card p-8 shadow-card md:grid-cols-2">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-light">
          Demostrador tecnológico
        </p>
        <h3 className="mt-2 text-2xl font-bold text-ink">P180 Digital Score</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Diagnóstico interactivo y gratuito. El potencial cliente lo completa desde la web, recibe
          su puntaje y agenda una reunión de diagnóstico y propuesta de implementación.
        </p>
        <p className="mt-3 text-xs text-muted">
          Instrumento propio de Propósito 180 — no es una certificación oficial.
        </p>
      </div>

      <div>
        <p className="text-xs text-muted">Demostración interactiva del diagnóstico</p>
        <div className="mt-2 flex items-end gap-2">
          <span className="text-4xl font-bold text-teal">{total}</span>
          <span className="pb-1 text-sm text-muted">/100</span>
          <span className="pb-1.5 ml-2 text-sm font-semibold text-ink">{maturityLabel(total)}</span>
        </div>

        <div className="mt-6 flex flex-col gap-5">
          {categories.map((c) => (
            <div key={c.key}>
              <div className="flex items-center justify-between text-sm">
                <span className="text-ink">{c.label}</span>
                <span className="text-muted">{values[c.key]}/4</span>
              </div>
              <input
                type="range"
                min={0}
                max={4}
                step={1}
                value={values[c.key]}
                onChange={(e) =>
                  setValues((v) => ({ ...v, [c.key]: Number(e.target.value) }))
                }
                className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-navy accent-teal"
                aria-label={c.label}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
