import { LUGARES, MAXIMO, TEMAS } from '../data/temas';

export interface Consulta {
  nombre: string;
  correo: string;
  tema?: (typeof TEMAS)[number];
  lugar?: string;
  hoy: string;
}

export type Revision =
  | { tipo: 'valida'; consulta: Consulta }
  | { tipo: 'invalida'; motivo: string }
  /** Parece un bot: se responde como si se hubiera enviado, sin enviar nada. */
  | { tipo: 'bot' };

/** Menos que esto entre que carga la página y se envía no lo hace una persona. */
const ESPERA_MINIMA_MS = 2500;

const texto = (valor: unknown) => (typeof valor === 'string' ? valor.trim() : '');

export function revisarConsulta(datos: unknown, ahora = Date.now()): Revision {
  if (typeof datos !== 'object' || datos === null) return { tipo: 'invalida', motivo: 'formato' };
  const d = datos as Record<string, unknown>;

  // Trampas para bots: un campo oculto que una persona no ve y el tiempo de llenado.
  if (texto(d.web) !== '') return { tipo: 'bot' };
  const inicio = Number(d.inicio);
  if (Number.isFinite(inicio) && ahora - inicio < ESPERA_MINIMA_MS) return { tipo: 'bot' };

  const nombre = texto(d.nombre).replace(/\s+/g, ' ');
  const correo = texto(d.correo);
  const hoy = texto(d.hoy);

  if (!nombre || nombre.length > MAXIMO.nombre) return { tipo: 'invalida', motivo: 'nombre' };
  if (correo.length > MAXIMO.correo || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
    return { tipo: 'invalida', motivo: 'correo' };
  }
  if (hoy.length > MAXIMO.hoy) return { tipo: 'invalida', motivo: 'hoy' };

  const tema = TEMAS.find((t) => t.id === texto(d.tema));
  const lugar = LUGARES[texto(d.lugar) as keyof typeof LUGARES];

  return { tipo: 'valida', consulta: { nombre, correo, tema, lugar, hoy } };
}

/** El aviso que llega a mi correo. Texto plano: lo escrito no se interpreta como HTML. */
export function armarAviso(c: Consulta) {
  const asunto = `Consulta de ${c.nombre}${c.tema ? `: ${c.tema.texto}` : ''}`;
  const cuerpo = [
    `Nombre: ${c.nombre}`,
    `Correo: ${c.correo}`,
    `Dónde está el enredo: ${c.tema?.texto ?? 'No lo marcó'}`,
    `Dónde conversar: ${c.lugar ?? 'No lo marcó'}`,
    '',
    'Cómo lo hace hoy:',
    c.hoy || '(lo dejó en blanco)',
    '',
    '—',
    'Enviado desde el formulario de servicio.soteiro.dev. Responde este correo para escribirle.',
  ].join('\n');
  return { asunto, cuerpo };
}
