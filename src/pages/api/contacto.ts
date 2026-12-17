import type { APIRoute } from 'astro';
import { RESEND_API_KEY } from 'astro:env/server';
import { CORREO, REMITENTE_FORMULARIO } from '../../config/site';
import { armarAviso, revisarConsulta } from '../../lib/consulta';

// Esta ruta corre en el Worker; el resto del sitio es estático.
export const prerender = false;

const LARGO_MAXIMO_CUERPO = 16_000;

const responder = (status: number, cuerpo: Record<string, unknown>) =>
  new Response(JSON.stringify(cuerpo), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

export const POST: APIRoute = async ({ request, url }) => {
  // Solo se acepta desde este mismo sitio.
  const origen = request.headers.get('Origin');
  if (origen && origen !== url.origin) return responder(403, { error: 'origen' });

  if (!request.headers.get('Content-Type')?.startsWith('application/json')) {
    return responder(415, { error: 'formato' });
  }

  const crudo = await request.text();
  if (crudo.length > LARGO_MAXIMO_CUERPO) return responder(413, { error: 'largo' });

  let datos: unknown;
  try {
    datos = JSON.parse(crudo);
  } catch {
    return responder(400, { error: 'formato' });
  }

  const revision = revisarConsulta(datos);
  if (revision.tipo === 'bot') return responder(200, { ok: true });
  if (revision.tipo === 'invalida') return responder(400, { error: revision.motivo });

  if (!RESEND_API_KEY || !CORREO) {
    console.error('Formulario sin configurar: falta RESEND_API_KEY o CORREO.');
    return responder(503, { error: 'sin-configurar' });
  }

  const { asunto, cuerpo } = armarAviso(revision.consulta);
  const envio = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: REMITENTE_FORMULARIO,
      to: [CORREO],
      reply_to: revision.consulta.correo,
      subject: asunto,
      text: cuerpo,
    }),
  });

  if (!envio.ok) {
    // Sin datos de la persona en el registro: solo el estado y la respuesta de Resend.
    console.error(`Resend respondió ${envio.status}: ${await envio.text()}`);
    return responder(502, { error: 'envio' });
  }

  return responder(200, { ok: true });
};
