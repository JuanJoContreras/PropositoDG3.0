"use client";

import { useActionState } from "react";
import { submitContactForm, type ContactFormState } from "@/lib/actions";
import { Button } from "@/components/ui/button";

const initialState: ContactFormState = { ok: false, message: "" };

// Formulario de la página /conversacion. Client Component porque usa
// useActionState (hook de React) para mostrar el resultado del Server Action.
export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="mt-8 grid gap-5" noValidate>
      <Field label="Nombre" name="nombre" required />
      <Field label="Empresa" name="empresa" required />
      <Field label="Cargo" name="cargo" />
      <Field label="Teléfono" name="telefono" type="tel" required />

      <label className="grid gap-2 text-sm font-medium text-ink">
        Desafío principal
        <textarea
          name="desafio"
          rows={4}
          className="rounded-xl border border-navy-border bg-navy-card px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-teal"
          placeholder="Cuéntanos brevemente qué te gustaría resolver"
        />
      </label>

      <Button type="submit" disabled={isPending} size="lg">
        {isPending ? "Enviando…" : "Enviar"}
      </Button>

      {state.message && (
        <p
          role="status"
          className={state.ok ? "text-sm text-teal-light" : "text-sm text-red-400"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink">
      {label}
      {required && <span className="text-teal-light"> *</span>}
      <input
        type={type}
        name={name}
        required={required}
        className="rounded-xl border border-navy-border bg-navy-card px-4 py-3 text-sm text-ink outline-none placeholder:text-muted focus:border-teal"
      />
    </label>
  );
}
