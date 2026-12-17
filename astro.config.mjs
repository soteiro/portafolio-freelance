// @ts-check
import { defineConfig, envField } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // Debe coincidir con SITE_URL en src/config/site.ts.
  site: 'https://servicio.soteiro.dev',

  // La página se genera al compilar. Solo /api/contacto corre en el Worker
  // (lleva `prerender = false`).
  adapter: cloudflare({
    // Las capturas se optimizan al compilar, con sharp; no hace falta Cloudflare Images.
    imageService: 'compile',
  }),

  // Sin sesiones: el sitio no las usa y así no pide un KV.
  session: false,

  env: {
    schema: {
      // Opcional para que el sitio compile sin ella; sin la clave, el formulario
      // responde que no pudo enviar.
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
});
