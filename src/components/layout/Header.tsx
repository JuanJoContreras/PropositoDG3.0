import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

// Header sticky. Server Component: no necesita interactividad de cliente.
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-navy-deep/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-sm font-extrabold tracking-wide text-ink">
          PROPÓSITO&nbsp;180
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex" aria-label="Navegación principal">
          <a href="#sistema">Sistema</a>
          <a href="#capacidades">Capacidades</a>
          <a href="#casos">Casos</a>
          <a href="#contacto">Contacto</a>
        </nav>
        <Link href="/conversacion" className={buttonVariants({ size: "sm" })}>
          Agendar conversación
        </Link>
      </div>
    </header>
  );
}
