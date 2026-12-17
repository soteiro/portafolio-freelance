/** Debe coincidir con `site` en astro.config.mjs. */
export const SITE_URL = 'https://diegosoto.cl';
export const SITE_NAME = 'Diego Soto';
/** Lo que se busca va primero; el nombre al final. */
export const TITULO = 'Sistemas a medida y páginas web en Valdivia | Diego Soto';
export const DESCRIPCION =
  'Hago sistemas a medida y páginas web para negocios de Valdivia. Me muestras dónde está el enredo y de la parte técnica me encargo yo.';

/** Portafolio técnico, pensado para reclutadores y empresas. */
export const PORTAFOLIO_TECNICO = 'https://soteiro.dev';

export const DEMO_CASSANDRA = 'https://demo-cassandra.soteiro.dev';

/** Correo de contacto. Vacío, la página muestra «[TU CORREO]». */
export const CORREO: string = 'contacto@diegosoto.cl';

/**
 * Ruta que recibe el formulario (src/pages/api/contacto.ts). Vacía, el
 * formulario valida pero avisa que no se envió nada: nunca muestra un
 * «Gracias» falso.
 */
export const RUTA_FORMULARIO: string = '/api/contacto';

/**
 * Remitente de los avisos del formulario. Su dominio debe estar verificado en
 * Resend. Las consultas llegan a CORREO y, al responder, la respuesta va a la
 * persona que escribió.
 */
export const REMITENTE_FORMULARIO = 'Formulario web <formulario@diegosoto.cl>';
