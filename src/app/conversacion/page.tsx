import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Agenda tu conversación estratégica",
  description:
    "Cuéntanos sobre tu empresa y tu principal desafío comercial. Te contactamos para agendar una conversación estratégica sin costo.",
  alternates: { canonical: "/conversacion" },
};

export default function ConversacionPage() {
  return (
    <section className="py-16 md:py-24">
      <div className="container max-w-xl">
        <h1 className="text-3xl font-bold text-ink md:text-4xl">
          Agenda tu conversación estratégica
        </h1>
        <p className="mt-4 text-muted">
          Completa tus datos y te contactaremos para coordinar una reunión de
          diagnóstico sin costo.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}
