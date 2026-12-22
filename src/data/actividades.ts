/**
 * Fotos de la sección «Actividades del Proyecto» (página de inicio).
 *
 * - Para agregar una foto: copiarla a /public/images/activities/... y añadir un objeto a `fotos`.
 * - Para agregar una fase: añadir un objeto a `fases` (la pestaña y el carrusel se generan solos).
 * - La pestaña que se abre al cargar la página es la que tenga `porDefecto: true`.
 */

export interface FotoActividad {
  src: string;
  /** Descripción breve que se muestra debajo de la foto y en la vista ampliada. */
  descripcion: string;
  /** Texto alternativo; si falta se usa `descripcion`. */
  alt?: string;
}

export interface FaseProyecto {
  id: string;
  etiqueta: string;
  lugar: string;
  titulo: string;
  porDefecto?: boolean;
  fotos: FotoActividad[];
}

export const fases: FaseProyecto[] = [
  {
    id: 'fase-1',
    etiqueta: 'Fase 1',
    lugar: 'Parroquia Baños · Comunidad rural',
    titulo: 'IA en la promoción del automuestreo',
    fotos: [
      {
        src: '/images/activities/actividad1.jpg',
        descripcion: 'Preparación del equipo antes de la jornada en la parroquia Baños.',
      },
      {
        src: '/images/activities/actividad2.jpg',
        descripcion: 'Socialización del proyecto con mujeres de la comunidad.',
      },
      {
        src: '/images/activities/actividad3.jpg',
        descripcion: 'Jornada de promoción del automuestreo.',
      },
      {
        src: '/images/activities/actividad4.jpg',
        descripcion: 'Participantes conocen la app SISA en sus teléfonos.',
      },
    ],
  },
  {
    id: 'fase-2',
    etiqueta: 'Fase 2',
    lugar: 'Universidad de Cuenca · Comunidad urbana',
    titulo: 'Evaluación comparativa: APP vs Folleto',
    porDefecto: true,
    fotos: [
      {
        src: '/images/activities/fase2/app-sisa-consulta.jpg',
        descripcion: 'Campaña de automuestreo.',
        alt: 'Una participante revisa la app SISA durante su cita.',
      },
      {
        src: '/images/activities/fase2/convocatoria-campus.jpg',
        descripcion: 'Convocatoria a docentes, trabajadoras y empleadas en la pantalla de la biblioteca del Campus Central.',
      },
      {
        src: '/images/activities/fase2/atencion-participante.jpg',
        descripcion: 'Campaña de automuestreo.',
        alt: 'Atención individual a una participante en el consultorio del proyecto.',
      },
      {
        src: '/images/activities/fase2/asesoria-consultorio.jpg',
        descripcion: 'Campaña de automuestreo.',
        alt: 'Asesoría personalizada sobre el automuestreo.',
      },
      {
        src: '/images/activities/fase2/acompanamiento-participante.jpg',
        descripcion: 'Campaña de automuestreo.',
        alt: 'Acompañamiento a una participante durante la evaluación.',
      },
    ],
  },
];
