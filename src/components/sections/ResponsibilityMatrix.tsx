import { getResponsibilityMatrix } from "@/lib/content";
import { FadeIn } from "@/components/motion/FadeIn";

// Sección 9 — Matriz de responsabilidades. Tabla semántica simple.
export function ResponsibilityMatrix() {
  const rows = getResponsibilityMatrix();

  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <FadeIn>
          <h2 className="max-w-2xl text-2xl font-bold text-ink md:text-3xl">
            Matriz operativa: entregables y responsabilidades
          </h2>
        </FadeIn>
        <div className="mt-10 overflow-x-auto rounded-2xl border border-navy-border">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="bg-navy-card">
                <th scope="col" className="p-4 text-sm font-semibold text-muted">
                  Entregable
                </th>
                <th scope="col" className="p-4 text-sm font-semibold text-teal-light">
                  Propósito 180
                </th>
                <th scope="col" className="p-4 text-sm font-semibold text-muted">
                  Cliente
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.deliverable} className="border-t border-navy-border">
                  <th scope="row" className="p-4 text-sm font-medium text-ink">
                    {row.deliverable}
                  </th>
                  <td className="p-4 text-sm text-ink">{row.p180}</td>
                  <td className="p-4 text-sm text-muted">{row.client}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
