# Propósito 180 — Digital Growth AI (landing)

Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui + Framer Motion.

## Instalación

```bash
npm install
npm run dev
```

## Estructura

```
src/
  app/
    layout.tsx        # metadata global, schema Organization, fuente Inter
    page.tsx           # ensambla las 10 secciones en orden
    conversacion/       # /conversacion — formulario de contacto
    api/contacto/        # endpoint API alternativo al Server Action
    sitemap.ts, robots.ts
  components/
    layout/              # Header, Footer
    sections/             # las 10 secciones + ContactForm
    ui/                     # Button, Card, Badge (estilo shadcn)
    motion/                  # FadeIn (único wrapper de Framer Motion)
  lib/
    content.ts               # datos de la landing — reemplazar por fetch a CMS
    seo.ts                     # JSON-LD Organization/Service
    actions.ts                  # Server Action del formulario
    utils.ts                     # helper cn()
  types/content.ts                # contrato de tipos entre UI y datos
```

## Conectar un CMS más adelante

`src/lib/content.ts` concentra todo el contenido de la landing detrás de
funciones (`getProblems()`, `getCaseStudies()`, etc.) que hoy devuelven
datos estáticos. Para conectar Sanity o Payload, basta con reemplazar el
cuerpo de cada función por un `fetch`/query al CMS que devuelva el mismo
tipo (`src/types/content.ts`): ningún componente de `components/sections`
necesita cambiar.

## Pendiente antes de producción

- Agregar `/public/og-image.jpg` y `/public/logo.png` (referenciados en metadata/schema).
- Reemplazar el `console.log` de `lib/actions.ts` y `api/contacto/route.ts`
  por el envío real (CRM, email transaccional o webhook).
- Ajustar `siteConfig.url` en `src/lib/seo.ts` al dominio definitivo.
