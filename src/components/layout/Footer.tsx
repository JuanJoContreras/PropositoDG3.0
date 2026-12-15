import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Propósito 180", href: "https://www.proposito180.cl" },
  { label: "Equipo", href: "https://www.proposito180.cl#equipo" },
  { label: "Soluciones Estratégicas", href: "https://www.proposito180.cl#soluciones" },
  { label: "Servicios", href: "https://www.proposito180.cl#servicios" },
  { label: "Contacto", href: "/conversacion" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night pt-14">
      <div className="container">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="text-base font-extrabold tracking-wide text-white">PROPÓSITO&nbsp;180</p>
            <p className="mt-1 text-xs text-white/50">Strategic Consulting</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Estrategia organizacional, innovación y desarrollo humano al servicio del
              crecimiento de tu empresa.
            </p>
            <div className="mt-4 flex gap-4 text-xs text-white/50">
              <span>LinkedIn</span>
              <span>Instagram</span>
              <span>Email</span>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-white">Navegación</p>
            <ul className="flex flex-col gap-2 text-sm text-white/60">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold text-white">Contacto</p>
            <ul className="flex flex-col gap-2 text-sm text-white/60">
              <li>contacto@proposito180.cl</li>
              <li>+56 9 0000 0000</li>
              <li>Av. Nueva Providencia 1881, Of. 201, Providencia, Santiago</li>
            </ul>
            <Link href="/conversacion" className={buttonVariants({ variant: "outline", size: "sm" }) + " mt-5 border-white/20 text-white hover:bg-white/10"}>
              Agenda una conversación
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Propósito 180. Todos los derechos reservados.</p>
          <a href="#top">Volver arriba ↑</a>
        </div>
      </div>
    </footer>
  );
}
