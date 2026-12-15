import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

// Header sticky. El toggle de tema es el único trozo de cliente aquí.
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy-border bg-navy/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="text-sm font-extrabold tracking-wide text-ink">
          PROPÓSITO&nbsp;180
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted md:flex" aria-label="Navegación principal">
          <a href="#arquitectura">Digital Growth AI</a>
          <a href="#diagnostico">Diagnóstico</a>
          <a href="#capacidades">Capacidades</a>
          <a href="#casos">Casos</a>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/conversacion" className={buttonVariants({ size: "sm" })}>
            Agendar conversación
          </Link>
        </div>
      </div>
    </header>
  );
}
