/**
 * Noticias de la página /noticias.
 *
 * Para publicar una noticia nueva: copiar sus imágenes a /public/images/noticias/<carpeta>/ y
 * añadir un objeto al inicio de `noticias` (la página las ordena por `fecha`, de la más reciente
 * a la más antigua). Las categorías del filtro salen de `categorias`.
 */

export const categorias = [
  'Investigación e innovación',
  'Congresos y eventos',
  'Presencia en medios',
  'Vinculación con la comunidad',
] as const;

export type Categoria = (typeof categorias)[number];

export interface ImagenNoticia {
  src: string;
  alt: string;
  /** Afiches, portadas o capturas con texto: se muestran completos, sin recortar. */
  completa?: boolean;
}

export interface EnlaceNoticia {
  texto: string;
  url: string;
}

export interface Noticia {
  id: string;
  titulo: string;
  categoria: Categoria;
  /** Fecha ISO para ordenar (si es un rango, el primer día). */
  fecha: string;
  /** Texto de fecha tal como se muestra. */
  fechaTexto: string;
  /** Resumen corto de la tarjeta. */
  resumen: string;
  /** Texto completo de «Leer más», un párrafo por elemento. */
  cuerpo: string[];
  /** La primera imagen es la portada de la tarjeta; el resto forma la galería. */
  imagenes: ImagenNoticia[];
  enlaces?: EnlaceNoticia[];
}

const img = (carpeta: string, archivo: string) => `/images/noticias/${carpeta}/${archivo}`;

export const noticias: Noticia[] = [
  {
    id: 'charla-vph',
    titulo: 'Invitación a charla informativa sobre el VPH',
    categoria: 'Vinculación con la comunidad',
    fecha: '2026-12-18',
    fechaTexto: '18 de diciembre de 2026',
    resumen: 'Charla dirigida por el Dr. Bernardo Vega. Martes 22 de diciembre de 2026, 16:30, vía Zoom.',
    cuerpo: [
      'Como parte del proyecto, queremos invitarle a una charla informativa dirigida por el Dr. Bernardo Vega, con el objetivo de brindar información sobre el Virus del Papiloma Humano (VPH), su prevención, detección temprana y resolver sus inquietudes.',
      'Fecha: martes, 22 de diciembre de 2026 · Hora: 16:30 · Modalidad: virtual, a través de Zoom.',
      'Será un espacio de aprendizaje y diálogo en el que podrán aclarar sus dudas y fortalecer sus conocimientos sobre el cuidado de su salud.',
    ],
    imagenes: [
      { src: img('charla-vph', 'invitacion.jpg'), alt: 'Invitación a la charla informativa sobre el VPH', completa: true },
    ],
    enlaces: [{ texto: 'Unirse por Zoom', url: 'https://cedia.zoom.us/j/85213563775' }],
  },
  {
    id: 'congreso-redu',
    titulo: 'Participación en el XIII Congreso Internacional REDU',
    categoria: 'Congresos y eventos',
    fecha: '2026-11-18',
    fechaTexto: '18–19 de noviembre de 2026',
    resumen: 'Presentación del trabajo sobre adherencia al automuestreo en zonas rurales y urbanas.',
    cuerpo: [
      'En el marco del XIII Congreso Internacional REDU, denominado «Ética en la ciencia: desafíos y responsabilidades de la academia frente a los nuevos paradigmas», el equipo investigador de la Universidad de Cuenca presentó el trabajo titulado «Mejora de la adherencia al automuestreo mediante un análisis comparativo en zonas rurales y urbanas».',
      'La investigación, desarrollada por Villie Morocho-Zurita, Bernardo Vega-Crespo y Julissa Zegarra-Cabrera, aborda el aporte de SISA en la promoción del automuestreo para la detección del VPH, considerando las experiencias de las dos fases del proyecto.',
      'El trabajo destaca las diferencias relacionadas con la familiaridad tecnológica, la autonomía de las participantes y las necesidades de acompañamiento en contextos rurales y urbanos.',
      'Asimismo, se resaltó la importancia de incorporar principios éticos de privacidad, seguridad, equidad e inclusión en el desarrollo de soluciones de inteligencia artificial aplicadas a la salud.',
    ],
    imagenes: [
      { src: img('redu', 'poster-equipo.jpg'), alt: 'Equipo investigador junto al póster presentado en el Congreso REDU' },
      { src: img('redu', 'exposicion.jpg'), alt: 'Exposición del póster ante asistentes del congreso' },
      { src: img('redu', 'sesion-posteres.jpg'), alt: 'Asistentes recorren la sesión de pósteres del Congreso REDU' },
      { src: img('redu', 'equipo-sede.jpg'), alt: 'Integrantes del equipo en la sede del congreso' },
    ],
    enlaces: [{ texto: 'Ver publicación en LinkedIn', url: 'https://lnkd.in/p/eyGEEUxB' }],
  },
  {
    id: 'congreso-risad',
    titulo:
      'Participación en el VI Congreso Iberoamericano RISAD de Salud Digital y del I Congreso Nacional ASADI RD, en República Dominicana',
    categoria: 'Congresos y eventos',
    fecha: '2026-11-04',
    fechaTexto: '4 de noviembre de 2026',
    resumen: 'Conferencia sobre la aplicación de agentes inteligentes en la salud.',
    cuerpo: [
      'En el marco del VI Congreso Iberoamericano RISAD de Salud Digital y del I Congreso Nacional ASADI RD, en República Dominicana, el Dr. Villie Morocho-Zurita, docente investigador de la Universidad de Cuenca, fue anunciado como conferencista con la temática «Un acercamiento a la aplicación de agentes inteligentes en la salud».',
      'La conferencia se enmarca en los avances relacionados con la incorporación de inteligencia artificial y tecnologías emergentes en el ámbito sanitario.',
      'La presencia de investigadores de la Universidad de Cuenca en estos espacios académicos internacionales representa una oportunidad para fortalecer el intercambio de conocimientos, la cooperación científica y la discusión sobre los desafíos y oportunidades de la inteligencia artificial aplicada a la salud.',
    ],
    imagenes: [
      { src: img('risad', 'conferencia.jpg'), alt: 'El Dr. Villie Morocho durante su conferencia en el Congreso RISAD' },
      { src: img('risad', 'afiche.webp'), alt: 'Afiche de la conferencia «Un acercamiento a la aplicación de agentes inteligentes en la salud»', completa: true },
      { src: img('risad', 'escenario.jpg'), alt: 'Panel de la conferencia en el escenario del congreso' },
      { src: img('risad', 'auditorio.jpg'), alt: 'Auditorio del VI Congreso Iberoamericano RISAD' },
      { src: img('risad', 'participantes.jpg'), alt: 'Participantes del VI Congreso Iberoamericano RISAD' },
    ],
    enlaces: [{ texto: 'Ver publicación en Instagram', url: 'https://www.instagram.com/p/DfUk-MzllCK/?img_index=2' }],
  },
  {
    id: 'clias-presencia-medios',
    titulo: 'CLIAS destaca la presencia de SISA',
    categoria: 'Presencia en medios',
    fecha: '2026-08-14',
    fechaTexto: '14 de agosto de 2026',
    resumen: 'Difusión del proyecto en medios de comunicación ecuatorianos.',
    cuerpo: [
      'El Centro de Inteligencia Artificial y Salud para América Latina y el Caribe (CLIAS) publicó una nota sobre la presencia de SISA en medios de comunicación ecuatorianos, destacando el reportaje realizado por la revista Voz UCuenca y la entrevista radial al Dr. Villie Morocho.',
    ],
    imagenes: [{ src: img('clias-medios', 'portada.jpg'), alt: 'Imagen de la nota de CLIAS sobre SISA en medios' }],
    enlaces: [
      {
        texto: 'Leer la publicación de CLIAS',
        url: 'https://clias.iecs.org.ar/novedades/articulos/sisa-entrevistas-medios-vph-universidad-cuenca/',
      },
    ],
  },
  {
    id: 'clias-desarrollo-sisa',
    titulo: 'CLIAS destaca el desarrollo de SISA',
    categoria: 'Investigación e innovación',
    fecha: '2026-07-27',
    fechaTexto: '27 de julio de 2026',
    resumen: 'Inteligencia artificial y automuestreo para la detección temprana del VPH.',
    cuerpo: [
      'El Centro de Inteligencia Artificial y Salud para América Latina y el Caribe (CLIAS) difundió los avances del proyecto SISA, una iniciativa de investigación que integra inteligencia artificial, acompañamiento digital y automuestreo para la detección temprana del virus del papiloma humano (VPH).',
      'La publicación resalta el trabajo interdisciplinario desarrollado por investigadores de la Universidad de Cuenca, así como la experiencia de validación de la herramienta tecnológica en la parroquia Baños.',
    ],
    imagenes: [{ src: img('clias-desarrollo', 'app-sisa.jpg'), alt: 'La app SISA en un teléfono móvil' }],
    enlaces: [
      {
        texto: 'Leer la publicación de CLIAS',
        url: 'https://clias.iecs.org.ar/novedades/articulos/sisa-inteligencia-artificial-automuestreo-vph/',
      },
    ],
  },
  {
    id: 'entrevista-la-969',
    titulo: 'SISA, innovación para la prevención del VPH en Ecuador | Por LA 96.9 FM',
    categoria: 'Presencia en medios',
    fecha: '2026-07-27',
    fechaTexto: '27 de julio de 2026',
    resumen: 'Entrevista al Dr. Villie Morocho-Zurita.',
    cuerpo: [
      'El Dr. Villie Morocho-Zurita comparte los avances del proyecto SISA en una entrevista radial, destacando el papel de la inteligencia artificial en la promoción de la salud sexual y el autocuidado.',
      'Durante la entrevista se abordó la importancia de incorporar herramientas de inteligencia artificial adaptadas al contexto local, respaldadas por información científica validada por profesionales de la salud.',
      'Asimismo, se destacó el potencial del automuestreo como estrategia para facilitar el acceso a la detección temprana del VPH y contribuir a la prevención del cáncer de cuello uterino.',
      'Este espacio de divulgación permitió acercar los avances de la investigación a la ciudadanía y promover la concientización sobre la salud sexual y el autocuidado.',
    ],
    imagenes: [
      { src: img('radio-969', 'entrevista.webp'), alt: 'Entrevista al Dr. Villie Morocho en el programa El Experto de LA 96.9 FM' },
    ],
    enlaces: [{ texto: 'Ver la entrevista en YouTube', url: 'https://www.youtube.com/watch?v=Z3zmRtuqFWI' }],
  },
  {
    id: 'el-mercurio',
    titulo: 'Diario El Mercurio destaca la investigación de la Universidad de Cuenca para la detección temprana del VPH',
    categoria: 'Presencia en medios',
    fecha: '2026-07-06',
    fechaTexto: '6 de julio de 2026',
    resumen: 'Difusión de la investigación universitaria en salud.',
    cuerpo: [
      'El medio de comunicación local difunde el trabajo investigativo de la Universidad de Cuenca orientado a la detección temprana del VPH mediante el uso de herramientas digitales.',
      'El proyecto busca evaluar el aporte de las tecnologías digitales en la adherencia al automuestreo, facilitando el acceso a información confiable y promoviendo la participación de las mujeres en los procesos de prevención del cáncer de cuello uterino.',
    ],
    imagenes: [{ src: img('el-mercurio', 'portada.jpg'), alt: 'Investigador de la Universidad de Cuenca con el equipo de automuestreo' }],
    enlaces: [
      {
        texto: 'Leer en El Mercurio',
        url: 'https://elmercurio.com.ec/salud-noticias/2026/07/06/universidad-cuenca-deteccion-vph-sisa-investigacion-salud+/',
      },
    ],
  },
  {
    id: 'voz-ucuenca',
    titulo: 'La revista institucional Voz UCuenca destaca el desarrollo de SISA',
    categoria: 'Presencia en medios',
    fecha: '2026-07-01',
    fechaTexto: '1 de julio de 2026',
    resumen: 'Reportaje institucional sobre SISA y la prevención del VPH.',
    cuerpo: [
      'En su edición número 48, correspondiente a julio de 2026, la revista Voz UCuenca presenta un reportaje sobre SISA (Sistema Inteligente de Salud Sexual y Autocuidado), una iniciativa desarrollada por un equipo multidisciplinario de investigadores de la Universidad de Cuenca.',
      'El reportaje destaca la integración de la inteligencia artificial en una aplicación móvil que proporciona información, orientación y acompañamiento durante el proceso de automuestreo para la detección del VPH.',
    ],
    imagenes: [
      { src: img('voz-ucuenca', 'portada-revista.jpg'), alt: 'Portada de la revista Voz UCuenca n.º 48, julio de 2026', completa: true },
      { src: img('voz-ucuenca', 'pagina-66-67.jpg'), alt: 'Páginas 66 y 67 del reportaje sobre SISA', completa: true },
      { src: img('voz-ucuenca', 'pagina-68-69.jpg'), alt: 'Páginas 68 y 69 del reportaje sobre SISA', completa: true },
      { src: img('voz-ucuenca', 'pagina-70-71.jpg'), alt: 'Páginas 70 y 71 del reportaje sobre SISA', completa: true },
    ],
  },
];
