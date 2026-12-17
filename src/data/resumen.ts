/**
 * Resumen del sitio para buscadores y modelos de lenguaje: lo usan los datos
 * estructurados (src/components/DatosEstructurados.astro) y /llms.txt.
 *
 * Los textos que ve la gente viven en los componentes. Si cambias qué ofreces
 * o cómo trabajas, actualiza también este archivo.
 */
export const SERVICIOS = [
  {
    nombre: 'Sistemas internos a medida',
    descripcion:
      'Junta en un solo sistema lo que hoy está en cuadernos, planillas y mensajes: pedidos, horas, tareas o clientes. Cada persona del equipo ve qué le toca y qué falta.',
  },
  {
    nombre: 'Páginas web y catálogos autogestionados',
    descripcion:
      'Una página sencilla, de una sola hoja, con lo que ofreces, dónde estás y cómo contactarte. Si vendes productos, un catálogo donde cambias fotos, textos y precios tú mismo.',
  },
  {
    nombre: 'Automatización y reportes por correo',
    descripcion:
      'Tareas repetidas que quedan andando solas: el informe semanal llega hecho a tu correo y los avisos salen a tiempo.',
  },
] as const;

export const NO_OFREZCO =
  'Tiendas en línea con pago integrado. Ya existen plataformas que lo hacen bien; ayudo a elegir una.';

export const PASOS = [
  'Conversamos, en persona en Valdivia o a distancia. No hace falta saber de computación.',
  'Propuesta cerrada por escrito: qué se hace, qué queda fuera, cuánto cuesta y cuándo estará.',
  'Entrega y acompañamiento: enseño a usarlo y respondo las dudas que aparezcan.',
] as const;
