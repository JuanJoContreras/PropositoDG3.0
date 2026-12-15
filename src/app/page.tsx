import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { OrgArchitecture } from "@/components/sections/OrgArchitecture";
import { DemoSection } from "@/components/sections/DemoSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SystemTimeline } from "@/components/sections/SystemTimeline";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { CapabilitiesGrid } from "@/components/sections/CapabilitiesGrid";
import { Roadmap90Days } from "@/components/sections/Roadmap90Days";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { WhyUs } from "@/components/sections/WhyUs";
import { ResponsibilityMatrix } from "@/components/sections/ResponsibilityMatrix";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FormSplit } from "@/components/sections/FormSplit";
import { serviceSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Digital Growth AI | Propósito 180 — Crecimiento digital para pymes en Chile",
};

// Orden fijo de secciones según la estructura definida para la landing.
export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema()) }}
      />
      <Hero />
      <OrgArchitecture />
      <ProblemSection />
      <DemoSection />
      <SystemTimeline />
      <ComparisonTable />
      <CapabilitiesGrid />
      <Roadmap90Days />
      <CaseStudies />
      <WhyUs />
      <ResponsibilityMatrix />
      <FinalCTA />
      <FormSplit />
    </>
  );
}
