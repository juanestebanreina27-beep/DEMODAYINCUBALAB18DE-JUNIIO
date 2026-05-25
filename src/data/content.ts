export interface TeamMember {
  name: string;
}

export interface PitchProject {
  id: number;
  name: string;
  tag: string;
  members: TeamMember[];
  audioEntrada: string;
  productImage: string;
  pdfPath?: string;
}

export interface Juror {
  name: string;
  focus: string;
  experience: string;
  image: string;
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';
  objectPosition?: string;
}

export interface HubMember {
  name: string;
  role: string;
  description: string;
  image: string;
}

export const HUB_MEMBERS: HubMember[] = [
  {
    name: 'América Castiblanco',
    role: 'Gerente del Área de Emprendimiento de la Universidad El Bosque',
    description: 'Ingeniera industrial, magister en innovacion y MBA con 18 años de trayectoria profesional. Fue Vicepresidente de Emprendimiento de iNNpulsa Colombia y COO de SEED MG en Brasil. Socia fundadora de Inventta Colombia, profesora cátedra de 9 universidades.',
    image: '/assets/img/hub_1.png',
  },
  {
    name: 'Paola Machuca',
    role: 'Profesional del Área de Emprendimiento',
    description: 'Administradora de empresas con énfasis en mercadeo; con más de 6 años de experiencia en gestión administrativa y gerencial. Liderazgo, gestión de procesos y comunicación asertiva enfocada en resultados.',
    image: '/assets/img/hub_2.jpg',
  },
  {
    name: 'Juan Esteban Reina',
    role: 'Practicante del Área de Emprendimiento',
    description: 'Estudiante de marketing y transformación digital, productor musical e ingeniero de sonido con más de 6 años de experiencia en medios audiovisuales.',
    image: '/assets/img/hub_3.png',
  },
];

export const JURORS: Juror[] = [
  {
    name: 'Ana María Ortegón',
    focus: 'Socia fundadora de Empreser Tejido Empresarial',
    experience: 'Psicóloga, PhD en Ingeniería y Gestión del Conocimiento y Magíster en Psicología con especialización en Gestión del Talento Humano. Consultora y líder de proyectos en gestión del conocimiento, innovación, cambio organizacional y desarrollo de equipos de alto desempeño. Mentora de propósito de vida y miembro de grupos de investigación en Brasil y Colombia.',
    image: '/assets/img/jurado_1.png',
  },
  {
    name: 'Oscar Mauricio Ávila',
    focus: 'Consultor especializado en finanzas para Pymes y startups',
    experience: 'Profesional con sólida trayectoria en gerencia financiera, análisis estratégico y consultoría. Docente de pregrado y posgrado en Finanzas Internacionales, Contabilidad, Finanzas Empresariales y Análisis Financiero. Experto en planificación financiera, gestión de riesgos y optimización de recursos para la rentabilidad y sostenibilidad empresarial.',
    image: '/assets/img/jurado_2.png',
    objectFit: 'cover',
  },
  {
    name: 'América Castiblanco',
    focus: 'Gerente del Área de Emprendimiento de la Universidad El Bosque',
    experience: 'Ingeniera industrial, magister en innovacion y MBA con 18 años de trayectoria profesional. Fue Vicepresidente de Emprendimiento de iNNpulsa Colombia y COO de SEED MG en Brasil. Socia fundadora de Inventta Colombia, profesora cátedra de 9 universidades.',
    image: '/assets/img/jurado_3.png',
  },
];

export const PROJECTS: PitchProject[] = [
  {
    id: 1,
    name: 'SEMÁFORO DE ALIMENTOS',
    tag: 'Integrantes del Equipo',
    members: [
      { name: 'Mariana Lozano Useche' },
      { name: 'Nicolas Gómez Camargo' },
      { name: 'Miguel Ángel Cortes Ramos' },
      { name: 'Valentina Perez Ramírez' },
      { name: 'Giannina Quimey Correal Forero' },
      { name: 'Ana María Cardozo Pérez' },
    ],
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_1.jpg',
    pdfPath: '/assets/pdf/proyecto_1.pdf',
  },
  {
    id: 2,
    name: 'MINDU',
    tag: 'Integrantes del Equipo',
    members: [
      { name: 'María Guevara Rubio' },
      { name: 'Emanuel Fuentes Triana' },
      { name: 'Juan Pablo Moreno Silva' },
      { name: 'Julian Felipe López Morantes' },
      { name: 'María Alejandra España Calvano' },
    ],
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_2.jpg',
    pdfPath: '/assets/pdf/proyecto_2.pdf',
  },
  {
    id: 3,
    name: 'LA ALCANCIA',
    tag: 'Integrantes del Equipo',
    members: [
      { name: 'María José Pinzón Martínez' },
      { name: 'Ariadna Sofía Scarpetta Barrios' },
      { name: 'María de los Ángeles López Arena' },
    ],
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_3.jpg',
    pdfPath: '/assets/pdf/proyecto_3.pdf',
  },
  {
    id: 4,
    name: 'CONCIENCIA',
    tag: 'Integrantes del Equipo',
    members: [
      { name: 'Laura Alejandra Ayala Chávez' },
      { name: 'Sara Melissa Hernández Martínez' },
      { name: 'Paola Andrea Falcón Perez' },
      { name: 'Kim Yelim' },
      { name: 'María Gabriela Valdez Hidalgo' },
    ],
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_4.jpg',
    pdfPath: '/assets/pdf/proyecto_4.pdf',
  },
  {
    id: 5,
    name: 'SCREAM CONTAINER',
    tag: 'Integrantes del Equipo',
    members: [
      { name: 'Mariana Barriga Rodriguez' },
      { name: 'Santiago Camacho López' },
      { name: 'Isabella Diaz Britel' },
      { name: 'Ana María Pérez López' },
    ],
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_5.jpg',
    pdfPath: '/assets/pdf/proyecto_5.pdf',
  },
  {
    id: 6,
    name: 'OBJETIVAPP',
    tag: 'Integrantes del Equipo',
    members: [
      { name: 'Luna Valencia Guevara' },
      { name: 'Diego Alejandro Orjuela Tellez' },
      { name: 'Angie Natalia Valbuena Cortes' },
      { name: 'Deissy Katerine Meneses Suarez' },
    ],
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_6.jpg',
    pdfPath: '/assets/pdf/proyecto_6.pdf',
  },
  {
    id: 7,
    name: 'PROGRAMA PVC',
    tag: 'Integrantes del Equipo',
    members: [
      { name: 'Sofía Castro' },
      { name: 'Nicolas Martinez' },
      { name: 'Andres Preciado' },
      { name: 'Juan Jose Rivera' },
      { name: 'Camila Rojas' },
    ],
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_7.jpg',
    pdfPath: '/assets/pdf/proyecto_7.pdf',
  },
];

export const AGENDA_ITEMS = [
  'Bienvenida del Área de Emprendimiento del HUB',
  'Equipo de jurados',
  'Reglas y condiciones',
  'Criterios de evaluación',
  'Ronda de pitch',
  'Equipo ganador',
  'Cierre',
];

export const RULES = [
  { icon: 'Shuffle', label: 'Orden', detail: 'Sorteo aleatorio para el orden de participación.' },
  { icon: 'Clock', label: 'Pitch', detail: '5 minutos.' },
  { icon: 'MessageSquare', label: 'Feedback', detail: '5 minutos.' },
  { icon: 'CheckCircle', label: 'Calificación', detail: 'Inmediata tras el pitch según criterios establecidos.' },
  { icon: 'Trophy', label: 'Veredicto', detail: 'Se anunciará al equipo ganador al cierre del Demo Day.' },
];

export const CRITERIA = [
  { label: 'Impacto del proyecto', value: 100 },
  { label: 'Equipo de trabajo', value: 100 },
  { label: 'Claridad y comunicación', value: 100 },
  { label: 'Creatividad en la presentación', value: 100 },
  { label: 'Gestión del tiempo', value: 100 },
];

export const AUDIO_PATHS = {
  pitchLoop: '/assets/audio/pitch_loop.mp3',
  deliberationLoop: '/assets/audio/deliberation_loop.mp3',
  sfxTimesUp: '/assets/audio/sfx_times_up.mp3',
  ambientLoop: '/assets/audio/ambient_loop.mp3',
  winnerReveal: '/assets/audio/winner_reveal.mp3',
};

// ============================================================
// 🎚️ VOLÚMENES — Ajusta cada pista de 0.0 (silencio) a 1.0 (máximo)
//    fadeInMs  → duración del fade-in  en milisegundos
//    fadeOutMs → duración del fade-out en milisegundos
//
//  CONTEXTO DE CADA MOMENTO:
//  ─────────────────────────────────────────────────────────
//  • ambientLoop     → Nadie habla, solo navegación entre pantallas.
//                       Suave para crear atmósfera sin cansar.
//  • walkup          → Grupo caminando al escenario, nadie habla,
//                       momento de hype. Puede sonar con presencia.
//  • pitchLoop       → ⚠️ GENTE HABLANDO (presentación del pitch).
//                       Casi imperceptible, solo para llenar silencios.
//  • sfxTimesUp      → Alerta corta de "se acabó el tiempo".
//                       Notoria pero sin asustar, dura pocos segundos.
//  • deliberationLoop → ⚠️ JURADOS HABLANDO (retroalimentación).
//                       Muy bajita, no debe competir con las voces.
//  • winnerReveal    → Momento épico, nadie habla al inicio.
//                       Alta energía y celebración.
// ============================================================
export const AUDIO_VOLUMES = {
  // 🔈 Navegación entre pantallas — nadie habla, ambiente suave
  ambientLoop: 0.18,

  // 🎶 Entrada al escenario — nadie habla, momento de energía
  walkup: 0.75,

  // 🎤 PITCH EN CURSO — gente hablando, casi imperceptible
  pitchLoop: 0.08,

  // ⏰ Alerta de tiempo — corta y clara, sin ser agresiva
  sfxTimesUp: 0.65,

  // 💬 JURADOS DANDO FEEDBACK — gente hablando, muy bajita
  deliberationLoop: 0.10,

  // 🏆 Revelación del ganador — momento épico, alta energía
  winnerReveal: 0.85,

  // ⏱️ Duración de las transiciones (en milisegundos)
  fadeInMs: 2000,    // 2 segundos — entrada gradual y suave
  fadeOutMs: 1500,   // 1.5 segundos — salida gentil sin cortes
};
