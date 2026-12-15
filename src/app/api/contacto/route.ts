import { NextResponse } from "next/server";

// Ruta API alternativa al Server Action, útil si el formulario se consume
// desde un cliente externo (CMS headless, app móvil, etc).
export async function POST(request: Request) {
  const body = await request.json();

  const { nombre, empresa, cargo, telefono, desafio } = body ?? {};

  if (!nombre || !empresa || !telefono) {
    return NextResponse.json(
      { ok: false, error: "Nombre, empresa y teléfono son obligatorios." },
      { status: 400 }
    );
  }

  // TODO: reemplazar por el envío real (CRM, email transaccional o webhook).
  console.log("[contacto] Nuevo lead:", { nombre, empresa, cargo, telefono, desafio });

  return NextResponse.json({ ok: true });
}
