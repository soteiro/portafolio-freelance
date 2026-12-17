import { bindings, defineConfig } from 'cf/config';

// Configuración del Worker. El adaptador de Astro completa el entrypoint y la
// carpeta de archivos estáticos.
export default defineConfig({
  worker: {
    name: 'servicio-soteiro',
    compatibilityDate: '2026-12-01',
    env: {
      // En producción: `pnpm exec cf workers secrets update`. En local: .dev.vars.
      RESEND_API_KEY: bindings.secret(),
    },
  },
});
