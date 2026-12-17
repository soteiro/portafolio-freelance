import type { APIRoute } from 'astro';
import { SITE_URL } from '../config/site';

/**
 * Abierto a buscadores y asistentes de IA, que es la idea del sitio. El
 * entrenamiento de modelos (ai-train) queda sin declarar a propósito.
 *
 * Ojo: Cloudflare puede anteponer su propio robots.txt y bloquear bots de IA
 * desde el panel (Security → Bots / AI Crawl Control), pase lo que pase aquí.
 */
export const GET: APIRoute = () =>
  new Response(
    `User-agent: *
Content-Signal: search=yes, ai-input=yes
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
