/** Opciones de «¿Dónde está el enredo?». Las usa el formulario y la validación del servidor. */
export const TEMAS = [
  {
    id: 'orden',
    texto: 'Ordenar el trabajo de mi equipo',
    ejemplo: 'Por ejemplo: anoto los pedidos en un cuaderno y en la tarde los paso a una planilla.',
  },
  {
    id: 'pagina',
    texto: 'Que me encuentren en internet',
    ejemplo: 'Por ejemplo: me recomiendan mucho, pero quien me busca en internet no encuentra nada.',
  },
  {
    id: 'catalogo',
    texto: 'Mostrar mis productos',
    ejemplo: 'Por ejemplo: mando fotos una por una cada vez que alguien me pregunta qué tengo.',
  },
  {
    id: 'repetir',
    texto: 'Dejar de repetir una tarea',
    ejemplo: 'Por ejemplo: todos los lunes junto los datos de la semana y armo el mismo resumen.',
  },
  {
    id: 'duda',
    texto: 'Todavía no lo tengo claro',
    ejemplo: 'Cuéntame cómo es un día normal en tu negocio y qué parte te cansa más.',
  },
] as const;

export const LUGARES = {
  valdivia: 'En persona, en Valdivia',
  distancia: 'A distancia',
} as const;

/** Largos máximos, iguales en el formulario y en el servidor. */
export const MAXIMO = { nombre: 100, correo: 254, hoy: 3000 } as const;
