// Fuente de datos de la landing "Digital Growth AI".
//
// Hoy devuelve contenido estático. Cuando se conecte un CMS (Sanity o
// Payload), cada función se reemplaza por un fetch real (ej. `sanityClient.fetch(...)`)
// manteniendo la misma firma y el mismo tipo de retorno: los componentes
// de /components/sections no necesitan cambiar.

import type {
  ProblemItem,
  SystemStep,
  ComparisonRow,
  Capability,
  RoadmapPhase,
  CaseStudy,
  Pillar,
  ResponsibilityRow,
} from "@/types/content";

export function getProblems(): ProblemItem[] {
  return [
    {
      number: "01",
      title: "Clientes insuficientes",
      description:
        "La captación depende del boca a boca o de referidos, sin un canal digital que genere oportunidades de forma constante.",
    },
    {
      number: "02",
      title: "Cotizaciones sin seguimiento",
      description:
        "Las solicitudes llegan por WhatsApp, correo o Instagram y se pierden entre canales, sin trazabilidad ni respuesta a tiempo.",
    },
    {
      number: "03",
      title: "Inversión sin trazabilidad",
      description:
        "Se invierte en publicidad sin saber cuántos leads, cotizaciones o ventas realmente genera cada peso invertido.",
    },
    {
      number: "04",
      title: "Tiempo que se pierde",
      description:
        "Tareas repetitivas de clasificación, respuesta y seguimiento comercial consumen horas que deberían ir a cerrar negocio.",
    },
  ];
}

export function getSystemSteps(): SystemStep[] {
  return [
    {
      number: "01",
      title: "Estrategia",
      description: "Diagnóstico de madurez digital y definición de objetivos comerciales medibles.",
    },
    {
      number: "02",
      title: "Captación",
      description: "Campañas de Google Ads, Meta Ads y SEO orientadas a generar leads calificados.",
    },
    {
      number: "03",
      title: "CRM + IA",
      description: "Clasificación automática de leads, respuesta asistida y seguimiento comercial en un solo lugar.",
    },
    {
      number: "04",
      title: "Resultados",
      description: "Dashboards de conversión, costo de adquisición y desempeño comercial en tiempo real.",
    },
  ];
}

export function getComparisonRows(): ComparisonRow[] {
  return [
    {
      dimension: "Presencia",
      before: "Una página web estática, sin actualizaciones",
      after: "Sistema digital vivo, optimizado para conversión",
    },
    {
      dimension: "Captación",
      before: "Publicidad esporádica, sin seguimiento de resultados",
      after: "Campañas continuas con métricas de costo por lead",
    },
    {
      dimension: "Gestión comercial",
      before: "Planillas y memoria del equipo",
      after: "CRM con clasificación de leads asistida por IA",
    },
    {
      dimension: "Toma de decisiones",
      before: "Intuición y reportes manuales",
      after: "Dashboards con datos de adquisición y conversión",
    },
    {
      dimension: "Resultado comercial",
      before: "Presencia online sin impacto medible",
      after: "Crecimiento estratégico con trazabilidad completa",
    },
  ];
}

export function getCapabilities(): Capability[] {
  return [
    {
      number: "01",
      title: "Digital Business Diagnosis",
      description:
        "Evaluación de madurez digital, competencia, procesos comerciales, canales de captación y oportunidades de automatización.",
    },
    {
      number: "02",
      title: "AI Marketing & Growth",
      description: "Google Ads, Meta Ads, SEO y generación de contenido asistida por IA.",
    },
    {
      number: "03",
      title: "Digital Experience",
      description: "Landing pages y sitios autoadministrables optimizados para conversión.",
    },
    {
      number: "04",
      title: "AI Business Automation",
      description: "Asistentes inteligentes para clasificación de leads y seguimiento comercial.",
    },
    {
      number: "05",
      title: "Revenue Operations",
      description: "Integración de marketing, CRM, cotizaciones y seguimiento de oportunidades.",
    },
    {
      number: "06",
      title: "Business Intelligence & Analytics",
      description: "Dashboards comerciales y análisis de conversión para decisiones basadas en datos.",
    },
  ];
}

export function getRoadmap(): RoadmapPhase[] {
  return [
    {
      month: "Mes 1",
      title: "Implementar",
      items: ["Diagnóstico y estrategia", "Configuración de CRM", "Lanzamiento de campañas iniciales"],
    },
    {
      month: "Mes 2",
      title: "Optimizar",
      items: ["Ajuste de campañas por desempeño", "Automatización de respuestas", "Primeros reportes de conversión"],
    },
    {
      month: "Mes 3",
      title: "Medir y escalar",
      items: ["Dashboard de resultados", "Plan de escalamiento comercial", "Definición de siguientes metas"],
    },
  ];
}

export function getCaseStudies(): CaseStudy[] {
  return [
    {
      client: "ClaroGlass",
      headline: "Cotizaciones generadas a partir de clientes captados digitalmente",
      metricLabel: "Cotizaciones generadas",
      metricValue: "$948,2 millones",
      description:
        "Estrategia digital, campañas Ads, CRM y desarrollo web para un fabricante de cierres plegables de cristal.",
      highlighted: true,
    },
    {
      client: "Confederación La Voz del Campo",
      headline: "Transformación digital institucional",
      description: "Modernización de la presencia web: dominio, hosting, seguridad y despliegue tecnológico.",
    },
  ];
}

export function getPillars(): Pillar[] {
  return [
    {
      title: "Experiencia real",
      description: "Más de 10 años liderando equipos y proyectos en telecomunicaciones, retail e industria.",
    },
    {
      title: "Ejecución, no solo consultoría",
      description: "Diseñamos, desarrollamos e implementamos: no entregamos solo recomendaciones.",
    },
    {
      title: "Resultados medibles",
      description: "Cada recomendación se traduce en indicadores comerciales concretos y trazables.",
    },
    {
      title: "Acompañamiento continuo",
      description: "Seguimos presentes después de la implementación, ajustando el sistema con el negocio.",
    },
  ];
}

export function getResponsibilityMatrix(): ResponsibilityRow[] {
  return [
    { deliverable: "Diagnóstico de madurez digital", p180: "Ejecuta", client: "Participa en entrevista" },
    { deliverable: "Configuración de campañas", p180: "Ejecuta", client: "Aprueba presupuesto" },
    { deliverable: "CRM y automatizaciones", p180: "Implementa", client: "Valida flujos comerciales" },
    { deliverable: "Contenido y creatividades", p180: "Produce", client: "Aprueba y entrega marca" },
    { deliverable: "Reporte mensual de resultados", p180: "Entrega", client: "Revisa en reunión mensual" },
  ];
}
