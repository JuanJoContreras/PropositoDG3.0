export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-deep py-10">
      <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted md:flex-row">
        <p>&copy; {new Date().getFullYear()} Propósito 180. Todos los derechos reservados.</p>
        <p>Av. Nueva Providencia 1881, Of. 201, Providencia, Santiago</p>
      </div>
    </footer>
  );
}
