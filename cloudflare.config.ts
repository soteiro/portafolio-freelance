import { bindings, defineConfig } from 'cf/config';

// Configuración del Worker. El adaptador de Astro completa el entrypoint y la
// carpeta de archivos estáticos.
export default defineConfig({
  worker: {
    name: 'servicio-soteiro',
    compatibilityDate: '2026-12-01',
    // Dominios propios del Worker; se aplican en cada `cf deploy`. Los dos
    // últimos redirigen a diegosoto.cl con reglas de redirección de Cloudflare,
    // pero siguen conectados para que su DNS exista.
    domains: ['diegosoto.cl', 'www.diegosoto.cl', 'servicio.soteiro.dev'],
    // Workers Logs: guarda cada petición y lo que escribe console.error (por
    // ejemplo, el motivo cuando Resend rechaza un envío). Se consultan en
    // Workers → servicio-soteiro → Logs, o con `pnpm exec cf observability tail`.
    observability: { enabled: true },
    env: {
      // En producción: `pnpm exec cf workers secrets update`. En local: .dev.vars.
      RESEND_API_KEY: bindings.secret(),
    },
  },
});
  