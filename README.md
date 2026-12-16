# servicio.soteiro.dev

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

## Pendiente

- `CORREO` en `src/config/site.ts`.
- `RUTA_FORMULARIO`: falta la ruta que recibe el POST y envía el correo con Resend. Mientras esté vacía, el formulario avisa que no se envió nada.
- Adaptador y deploy.
