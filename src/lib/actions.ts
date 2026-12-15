"use server";

// Server Action para el formulario de /conversacion.
// Corre en el servidor: sin exponer lógica ni credenciales al cliente.

export interface ContactFormState {
  ok: boolean;
  message: string;
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const nombre = formData.get("nombre")?.toString().trim();
  const empresa = formData.get("empresa")?.toString().trim();
  const cargo = formData.get("cargo")?.toString().trim();
  const telefono = formData.get("telefono")?.toString().trim();
  const desafio = formData.get("desafio")?.toString().trim();

  if (!nombre || !empresa || !telefono) {
    return { ok: false, message: "Nombre, empresa y teléfono son obligatorios." };
  }

  // TODO: reemplazar por el envío real (CRM, email transaccional o webhook).
  // Ejemplo futuro: await crm.createLead({ nombre, empresa, cargo, telefono, desafio })
  console.log("[conversacion] Nuevo lead:", { nombre, empresa, cargo, telefono, desafio });

  return { ok: true, message: "Gracias, recibimos tu solicitud. Te contactaremos a la brevedad." };
}
