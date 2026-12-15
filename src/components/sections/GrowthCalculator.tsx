"use client";

import { useMemo, useState } from "react";

// Supuestos del simulador (validados en la maqueta con el caso base
// 300.000 / 10.000 → 30 leads, 18 cotizaciones, 2.7 ventas, $6.750.000):
// - Tasa lead → cotización: 60%
// - Tasa cotización → venta: 15%
// - Ticket promedio por venta: $2.500.000
const LEAD_TO_QUOTE = 0.6;
const QUOTE_TO_SALE = 0.15;
const AVG_DEAL_VALUE = 2_500_000;

function fmt(n: number) {
  return new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 }).format(Math.round(n));
}

function Bar({ label, value, max, display }: { label: string; value: number; max: number; display: string }) {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-semibold text-ink">{display}</span>
      </div>
      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-navy">
        <div className="h-full rounded-full bg-teal transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

// Simulador de crecimiento comercial: orientado a empresas que venden
// proyectos o servicios de alto valor. El prospecto ajusta sus propios
// supuestos (inversión y costo por lead) y ve el ingreso potencial en
// tiempo real, con la misma lógica validada en la maqueta.
export function GrowthCalculator() {
  const [investment, setInvestment] = useState(300000);
  const [costPerLead, setCostPerLead] = useState(10000);

  const { leads, quotes, sales, revenue } = useMemo(() => {
    const leads = costPerLead > 0 ? investment / costPerLead : 0;
    const quotes = leads * LEAD_TO_QUOTE;
    const sales = quotes * QUOTE_TO_SALE;
    const revenue = sales * AVG_DEAL_VALUE;
    return { leads, quotes, sales, revenue };
  }, [investment, costPerLead]);

  return (
    <div className="grid gap-6 rounded-2xl border border-navy-border bg-navy-card p-8 shadow-card md:grid-cols-2">
      <div>
        <p className="text-sm font-semibold text-ink">Simulador de crecimiento comercial</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm text-muted">
            Inversión mensual Ads (CLP)
            <input
              type="number"
              min={0}
              step={10000}
              value={investment}
              onChange={(e) => setInvestment(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-navy-border bg-navy px-4 py-3 text-sm text-ink outline-none focus:border-teal"
            />
          </label>
          <label className="text-sm text-muted">
            Costo estimado por lead
            <input
              type="number"
              min={1}
              step={1000}
              value={costPerLead}
              onChange={(e) => setCostPerLead(Number(e.target.value) || 1)}
              className="mt-1 w-full rounded-xl border border-navy-border bg-navy px-4 py-3 text-sm text-ink outline-none focus:border-teal"
            />
          </label>
        </div>

        <div className="mt-7 flex flex-col gap-5">
          <Bar label="Leads generados" value={leads} max={Math.max(leads, 1)} display={fmt(leads)} />
          <Bar label="Cotizaciones" value={quotes} max={Math.max(leads, 1)} display={fmt(quotes)} />
          <Bar label="Ventas esperadas" value={sales} max={Math.max(leads, 1)} display={sales.toFixed(1)} />
        </div>

        <div className="mt-7 border-t border-navy-border pt-5">
          <p className="text-sm text-muted">Ingresos brutos potenciales mensuales</p>
          <p className="mt-1 text-3xl font-bold text-teal">${fmt(revenue)}</p>
        </div>
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-teal-light">
          Demostrador tecnológico
        </p>
        <h3 className="mt-2 text-2xl font-bold text-ink">Calculadora de potencial comercial</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Orientada a empresas que venden proyectos o servicios de alto valor: el prospecto ajusta
          sus propios supuestos y ve el ingreso potencial en tiempo real.
        </p>
      </div>
    </div>
  );
}
