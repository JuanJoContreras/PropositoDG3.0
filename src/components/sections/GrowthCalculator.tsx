"use client";

import { useMemo, useState } from "react";

function fmt(n: number) {
  return new Intl.NumberFormat("es-CL", { maximumFractionDigits: 0 }).format(Math.round(n));
}

function Bar({ label, value, max, display, tone }: { label: string; value: number; max: number; display: string; tone: "muted" | "teal" | "green" }) {
  const pct = Math.min(100, (value / max) * 100);
  const fillClass = tone === "teal" ? "bg-teal" : tone === "green" ? "bg-emerald-500" : "bg-muted/60";
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted">{label}</span>
        <span className="font-semibold text-ink">{display}</span>
      </div>
      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-navy">
        <div className={"h-full rounded-full transition-all " + fillClass} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function RateSlider({
  label, value, onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold text-ink">{label}</span>
        <span className="text-muted">{Math.round(value * 100)}%</span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(value * 100)}
        onChange={(e) => onChange(Number(e.target.value) / 100)}
        className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-full bg-navy accent-teal"
        aria-label={label}
      />
    </div>
  );
}

// Simulador de crecimiento comercial: orientado a empresas que venden
// proyectos o servicios de alto valor. Todos los supuestos son editables
// (inversión, costo por lead, ambas tasas de conversión y ticket promedio),
// validado contra el caso base de la maqueta: 300.000 / 10.000, 60% y 15%,
// ticket $2.500.000 → 30 leads, 18 cotizaciones, 2.7 ventas, $6.750.000.
export function GrowthCalculator() {
  const [investment, setInvestment] = useState(300000);
  const [costPerLead, setCostPerLead] = useState(10000);
  const [leadToQuote, setLeadToQuote] = useState(0.6);
  const [quoteToSale, setQuoteToSale] = useState(0.15);
  const [avgDeal, setAvgDeal] = useState(2_500_000);

  const { leads, quotes, sales, revenue } = useMemo(() => {
    const leads = costPerLead > 0 ? investment / costPerLead : 0;
    const quotes = leads * leadToQuote;
    const sales = quotes * quoteToSale;
    const revenue = sales * avgDeal;
    return { leads, quotes, sales, revenue };
  }, [investment, costPerLead, leadToQuote, quoteToSale, avgDeal]);

  return (
    <div className="rounded-2xl border border-navy-border bg-navy-card p-8 shadow-card">
      <p className="text-lg font-bold text-ink">Simulador de crecimiento comercial</p>
      <p className="text-sm text-muted">Modifica los supuestos para estimar oportunidades mensuales.</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-muted">
          Inversión mensual Ads (CLP)
          <input
            type="number" min={0} step={10000} value={investment}
            onChange={(e) => setInvestment(Number(e.target.value) || 0)}
            className="mt-1 w-full rounded-xl border border-navy-border bg-navy px-4 py-3 text-sm text-ink outline-none focus:border-teal"
          />
        </label>
        <label className="text-sm text-muted">
          Costo estimado por lead
          <input
            type="number" min={1} step={1000} value={costPerLead}
            onChange={(e) => setCostPerLead(Number(e.target.value) || 1)}
            className="mt-1 w-full rounded-xl border border-navy-border bg-navy px-4 py-3 text-sm text-ink outline-none focus:border-teal"
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-5">
        <RateSlider label="Conversión de leads a cotización" value={leadToQuote} onChange={setLeadToQuote} />
        <RateSlider label="Conversión de cotizaciones a venta" value={quoteToSale} onChange={setQuoteToSale} />
      </div>

      <label className="mt-6 block text-sm text-muted">
        Ticket promedio por venta (CLP)
        <input
          type="number" min={0} step={50000} value={avgDeal}
          onChange={(e) => setAvgDeal(Number(e.target.value) || 0)}
          className="mt-1 w-full rounded-xl border border-navy-border bg-navy px-4 py-3 text-sm text-ink outline-none focus:border-teal"
        />
      </label>

      <div className="mt-7 flex flex-col gap-5">
        <Bar label="Leads generados" value={leads} max={Math.max(leads, 1)} display={fmt(leads)} tone="muted" />
        <Bar label="Cotizaciones" value={quotes} max={Math.max(leads, 1)} display={fmt(quotes)} tone="teal" />
        <Bar label="Ventas esperadas" value={sales} max={Math.max(leads, 1)} display={sales.toFixed(1)} tone="green" />
      </div>

      <div className="mt-7 border-t border-navy-border pt-5">
        <p className="text-sm text-muted">Ingresos brutos potenciales mensuales</p>
        <p className="mt-1 text-3xl font-bold text-emerald-500">${fmt(revenue)}</p>
      </div>
    </div>
  );
}
