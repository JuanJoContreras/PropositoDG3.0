// Tipos de contenido de la landing. Esta capa de tipos es el "contrato"
// entre la UI y la fuente de datos: hoy la rellena lib/content.ts con
// datos estáticos; más adelante puede rellenarla un CMS (Sanity/Payload)
// sin tocar ningún componente, porque la forma de los datos no cambia.

export interface ProblemItem {
  number: string;
  title: string;
  description: string;
}

export interface SystemStep {
  number: string;
  title: string;
  description: string;
}

export interface ComparisonRow {
  dimension: string;
  before: string;
  after: string;
}

export interface Capability {
  number: string;
  title: string;
  description: string;
}

export interface RoadmapPhase {
  month: string;
  title: string;
  items: string[];
}

export interface CaseStudy {
  client: string;
  headline: string;
  metricLabel?: string;
  metricValue?: string;
  description: string;
  highlighted?: boolean;
}

export interface Pillar {
  title: string;
  description: string;
}

export interface ResponsibilityRow {
  deliverable: string;
  p180: string;
  client: string;
}
