import type { APIRoute } from 'astro';
import {
  CORREO,
  DEMO_CASSANDRA,
  DESCRIPCION,
  PORTAFOLIO_TECNICO,
  SITE_NAME,
  SITE_URL,
} from '../config/site';
import { NO_OFREZCO, PASOS, SERVICIOS } from '../data/resumen';

/**
 * Resumen en Markdown para modelos de lenguaje (propuesta llms.txt,
 * https://llmstxt.org). Sale de los mismos datos que los datos estructurados.
 */
export const GET: APIRoute = () => {
  const texto = `# ${SITE_NAME}: sistemas a medida y páginas web en Valdivia

> ${DESCRIPCION} Trabajo solo: la misma persona conversa contigo, te hace la propuesta, lo construye y te acompaña después. Atiendo en Valdivia (región de Los Ríos, Chile) y a distancia.

Este sitio está dirigido a dueñas y dueños de negocios pequeños que no son del área técnica.

## Qué hago

${SERVICIOS.map((s) => `- **${s.nombre}.** ${s.descripcion}`).join('\n')}

## Qué no hago

- ${NO_OFREZCO}

## Cómo trabajo

${PASOS.map((p, i) => `${i + 1}. ${p}`).join('\n')}

No publico precios ni plazos fijos: cada propuesta se arma después de la primera conversación.

## Muestra

- [Cassandra, demo en vivo](${DEMO_CASSANDRA}): un sistema propio para ordenar proyectos, tareas y fechas, que avisa cuando dos cosas chocan. Se usa en computador y teléfono. La demo tiene datos ficticios.

## Contacto

- [Formulario guiado](${SITE_URL}/#contacto)
${CORREO ? `- Correo: ${CORREO}\n` : ''}
## Enlaces

- [Sitio](${SITE_URL}/)
- [Portafolio técnico de ${SITE_NAME}](${PORTAFOLIO_TECNICO}): proyectos y experiencia, pensado para empresas y reclutadores.
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
