# diegosoto.cl

Landing de una página para ofrecer sistemas a medida y páginas web a negocios de Valdivia. Hecha con Astro, sin framework de CSS.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # revisa tipos y genera dist/
pnpm preview
```

## Dónde está cada cosa

| Qué | Archivo |
| --- | --- |
| Correo, demo, ruta del formulario, título y descripción | `src/config/site.ts` |
| Colores, letras y reglas de los dibujos | `src/styles/global.css` |
| Secciones, en orden | `src/components/`: `Portada`, `QueHago`, `Muestra`, `Pasos`, `Contacto` |
| Piezas de los dibujos | `Hilo`, `Rio`, `Barco`, `Dispositivos` |
| Capturas de Cassandra | `src/assets/` |

## El hilo

Un solo hilo recorre la página: enredo, lista, página, sobre, nudo, río y barco. Cada sección dibuja su tramo en un SVG que se estira a su ancho. Para que no se corte, **un tramo debe empezar en el mismo % horizontal en que termina el anterior**.

Bajo 820 px se usan los dibujos `.solo-angosto`; sobre ese ancho, los `.solo-ancho`.

## Formulario de contacto

El formulario envía la consulta a `/api/contacto` (`src/pages/api/contacto.ts`), la única ruta que corre en el Worker de Cloudflare. Esa ruta revisa los datos y manda un aviso a `CORREO` con [Resend](https://resend.com). El aviso trae la consulta en texto plano y, al responderlo, la respuesta va a quien escribió.

Contra el spam: un campo oculto que solo llenan los bots, un tiempo mínimo de llenado, largos máximos y solo peticiones desde el mismo sitio. A un bot se le responde como si se hubiera enviado, sin enviar nada.

Para activarlo:

1. En Resend, verifica el dominio del remitente (`REMITENTE_FORMULARIO` en `src/config/site.ts`, hoy `formulario@diegosoto.cl`) agregando los registros DNS que indica.
2. Crea una clave de API con permiso solo para enviar.
3. En local, copia `.dev.vars.example` como `.dev.vars` y pon la clave.
4. En Cloudflare, guárdala como secreto del Worker `servicio-soteiro`: `pnpm exec cf workers secrets update`.

Sin la clave, el sitio compila y el formulario responde «No se pudo enviar».

## Despliegue

`pnpm build` deja el Worker y los archivos estáticos en `.cloudflare/output/`. La configuración del Worker está en `cloudflare.config.ts`, que reemplaza a `wrangler.jsonc` desde `@astrojs/cloudflare` 15. Los dominios del Worker se declaran en `cloudflare.config.ts` (`domains`) y se aplican al desplegar: `pnpm exec cf deploy`.

`www.diegosoto.cl` y el dominio anterior, `servicio.soteiro.dev`, redirigen con un 301 a `diegosoto.cl` mediante reglas de redirección de Cloudflare (Rules → Redirect Rules en cada zona). Esas reglas viven en el panel, no en este repositorio.

## Buscadores y modelos de lenguaje

| Qué | Archivo |
| --- | --- |
| Título, descripción e imagen para compartir | `src/config/site.ts`, `src/layouts/Layout.astro`, `public/og.png` |
| Datos estructurados (schema.org) | `src/components/DatosEstructurados.astro` |
| `/robots.txt`, `/sitemap.xml`, `/llms.txt` | `src/pages/` |
| Resumen de servicios y pasos para los dos anteriores | `src/data/resumen.ts` |
| Encabezados de seguridad | `public/_headers` |

Los textos que ve la gente están en los componentes; `src/data/resumen.ts` repite lo esencial para buscadores y asistentes. Si cambias qué ofreces o cómo trabajas, actualiza ambos.

Cloudflare puede bloquear bots de IA y anteponer su propio `robots.txt` desde el panel, por encima de lo que diga `src/pages/robots.txt.ts`.

## Pendiente

- Verificar el dominio en Resend, crear la clave y guardarla como secreto (ver arriba).
