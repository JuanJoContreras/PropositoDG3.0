"use client";

import { useMemo, useState } from "react";

const categories = [
  { key: "presencia", label: "Presencia digital y página web" },
  { key: "captacion", label: "Captación de clientes online" },
  { key: "crm", label: "Gestión comercial y CRM" },
  { key: "automatizacion", label: "Automatización de procesos" },
  { key: "ia", label: "Uso de inteligencia artificial" },
  { key: "medicion", label: "Medición y análisis de datos" },
] as const;

type Key = (typeof categories)[number]["key"];

const initial: Record<Key, number> = {
  presencia: 2,
  captacion: 1,
  crm: 1,
  automatizacion: 0,
  ia: 1,
  medicion: 1,
};

function maturity(score: number) {
  if (score < 30)
    return { label: "Madurez inicial", text: "Existen oportunidades importantes de digitalización." };
  if (score < 60)
    return { label: "En desarrollo", text: "La empresa necesita integrar y optimizar sus herramientas." };
  if (score < 85)
    return { label: "Madurez avanzada", text: "Base sólida; falta conectar datos y automatización." };
  return { label: "Madurez consolidada", text: "Sistema digital maduro, con espacio para escalar." };
}

// Demostrador tecnológico: el visitante ajusta su propio nivel en cada
// categoría (0–4) y ve su puntaje de madurez digital en un gauge circular,
// en tiempo real. Instrumento propio de Propósito 180 — no es una
// certificación oficial.
export function P180DigitalScore() {
  const [values, setValues] = useState<Record<Key, number>>(initial);

  const total = useMemo(() => {
    const sum = Object.values(values).reduce((a, b) => a + b, 0);
    return Math.round((sum / (categories.length * 4)) * 100);
  }, [values]);

  const { label, text } = maturity(total);
  const circumference = 2 * Math.PI * 34;
  const dash = (total / 100) * circumference;

  return (
    <div className="rounded-2xl border border-navy-border bg-navy-card p-8 shadow-card">
      <p className="text-lg font-bold text-ink">P180 Digital Score</p>
      <p className="text-sm text-muted">Demostración interactiva del diagnóstico</p>

      <div className="mt-5 flex items-center gap-5">
        <svg width="88" height="88" viewBox="0 0 88 88" className="shrink-0" aria-hidden>
          <circle cx="44" cy="44" r="34" fill="none" stroke="rgb(var(--c-border))" strokeWidth="8" />
          <circle
            cx="44" cy="44" r="34" fill="none" stroke="rgb(var(--c-teal))" strokeWidth="8"
            strokeDasharray={`${dash} ${circumference}`} strokeLinecap="round"
            transform="rotate(-90 44 44)"
          />
          <text x="44" y="42" textAnchor="middle" className="fill-ink text-xl font-extrabold">
            {total}
          </text>
          <text x="44" y="56" textAnchor="middle" className="fill-muted text-[9px] font-semibold uppercase">
            de 100
          </text>
        </svg>
        <div>
          <p className="text-base font-bold text-ink">{label}</p>
          <p className="mt-1 text-sm text-muted">{text}</p>
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-5">
        {categories.map((c) => (
          <div key={c.key}>
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-ink">{c.label}</span>
              <span className="text-muted">{values[c.key]}/4</span>
            </div>
            <input
              type="range"
              min={0}
              max={4}
              step={1}
              value={values[c.key]}
              onChange={(e) => setValues((v) => ({ ...v, [c.key]: Number(e.target.value) }))}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-navy accent-teal"
              aria-label={c.label}
            />
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-between text-xs text-muted">
        <span>0 — No implementado</span>
        <span>4 — Optimizado</span>
      </div>

      <p className="mt-6 text-xs text-muted">
        Diagnóstico interactivo y gratuito. El potencial cliente lo completa desde la web, recibe
        su puntaje y agenda una reunión de diagnóstico y propuesta de implementación. Instrumento
        propio de Propósito 180 — no es una certificación oficial.
      </p>
    </div>
  );
}
