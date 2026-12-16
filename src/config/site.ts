/** Debe coincidir con `site` en astro.config.mjs. */
export const SITE_URL = 'https://servicio.soteiro.dev';
export const SITE_NAME = 'Soteiro';
export const TITULO = 'Soteiro: sistemas a medida y páginas web en Valdivia';
export const DESCRIPCION =
  'Hago sistemas a medida y páginas web para negocios de Valdivia. Me muestras dónde está el enredo y de la parte técnica me encargo yo.';

export const DEMO_CASSANDRA = 'https://demo-cassandra.soteiro.dev';

/** PENDIENTE: correo de contacto. Vacío, la página muestra «[TU CORREO]». */
export const CORREO: string = '';

/**
 * PENDIENTE: ruta que recibe el formulario por POST en JSON (por ejemplo
 * '/api/contacto', que enviaría el correo con Resend). Vacía, el formulario
 * valida pero avisa que no se envió nada: nunca muestra un «Gracias» falso.
 */
export const RUTA_FORMULARIO: string = '';
