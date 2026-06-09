export interface TeamMember {
  name: string;
  role?: string;
  expertise?: string;
  bio?: string;
}

export interface PitchProject {
  id: number;
  name: string;
  tag: string;
  description: string;
  responsableName: string;
  responsableRole: string;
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
  detailedBio?: string;
  fullTitle?: string;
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
    name: 'Lina Larrota',
    focus: 'Líder de Emprendimiento - Agencia Atenea',
    fullTitle: 'Líder Táctica del piloto 2600 Campus en la Agencia Atenea (Agencia Distrital para la Educación Superior, la Ciencia y la Tecnología de Bogotá)',
    experience: 'Economista con más de 19 años de experiencia liderando estrategias de emprendimiento, innovación y desarrollo de ecosistemas en el sector público colombiano.\n\nEspecialista en estructuración de proyectos de alto impacto y articulación de actores del ecosistema.',
    detailedBio: 'Lina Larrota es la Líder Táctica del piloto 2600 Campus en la Agencia Atenea (Agencia Distrital para la Educación Superior, la Ciencia y la Tecnología de Bogotá).\n\nAnteriormente se desempeñó como Directora de Emprendimiento de Alto Impacto en iNNpulsa Colombia, donde lideró políticas de innovación y desarrollo empresarial a nivel nacional.\n\nEs Economista egresada de la Universidad Industrial de Santander y cuenta con una Maestría en Ciencias Económicas de la Universidad Nacional de Colombia. Su trayectoria profesional abarca más de 19 años liderando con éxito estrategias y programas de emprendimiento, transferencia de conocimiento y fomento a la innovación pública y privada en Colombia.',
    image: '/assets/img/jurado_1.jpg',
  },
  {
    name: 'Laura Duarte',
    focus: 'Especialista en Innovación - LaCardio',
    fullTitle: 'Profesional en Estrategia de Innovación y Experiencia – Fundación Cardioinfantil (LaCardio)',
    experience: 'Diseñadora e Ingeniera Biomédica especializada en Healthcare Innovation y Design Thinking, con experiencia en proyectos de innovación en el sector salud.\n\nEnfocada en el diseño de experiencias centradas en las personas y el desarrollo de soluciones hospitalarias.',
    detailedBio: 'Líder en estrategia de innovación de laCardio. Diseñadora e ingeniera biomédica con experiencia en innovación estratégica en salud, enfocada en la transformación de modelos de atención, experiencia y operación hospitalaria.\n\nHa liderado iniciativas de alto impacto que integran diseño centrado en las personas, innovación abierta, investigación aplicada y desarrollo de soluciones orientadas a mejorar resultados clínicos, eficiencia institucional y sostenibilidad. Su trayectoria se ha enfocado en conectar capacidades interdisciplinarias para convertir retos complejos del sector salud en proyectos scalables con impacto organizacional y social.',
    image: '/assets/img/jurado_2.png',
    objectFit: 'cover',
  },
  {
    name: 'Alejandro Gómez Cano',
    focus: 'CEO & Co-founder - Pantera Makers',
    fullTitle: 'CEO & Co-founder de Pantera Makers',
    experience: 'Empresario con más de 15 años de experiencia en la intersección entre tecnología e impacto, liderando el desarrollo de startups en Latinoamérica.\n\nPartner estratégico enfocado en construir, estructurar y escalar empresas rentables con resultados reales.',
    detailedBio: 'Alejandro Gómez Cano es Ingeniero Industrial de la Universidad Nacional de Colombia y cuenta con una Maestría en Antropología de la Universidad de los Andes. A lo largo de su trayectoria ha liderado proyectos de innovación y emprendimiento en los 32 departamentos de Colombia, trabajando con actores clave del ecosistema público y privado.\n\nHa formado parte de entidades como la ANDI y el Ministerio de Comercio, Industria y Turismo, donde se desempeñó como asesor de Innovación y Emprendimiento. Además, fue negociador de la Mesa de Innovación de Colombia en la Alianza del Pacífico y posteriormente ocupó el cargo de Gerente de Aceleración en la Corporación Ventures.\n\nActualmente, es Partner y CEO de Pantera Makers, una de las aceleradoras de negocios más destacadas de Colombia y Latinoamérica, con más de 15 años de experiencia impulsando el crecimiento de emprendimientos y empresas de diferentes sectores, regiones y etapas de desarrollo.\n\nAdicionalmente, Alejandro hace parte de juntas directivas y espacios de liderazgo empresarial como ANDI del Futuro y ANDI Bogotá Región.',
    image: '/assets/img/jurado_3.png',
  },
];

export const PROJECTS: PitchProject[] = [
  {
    id: 1,
    name: 'INSULINAPRO',
    tag: 'Equipo del Proyecto',
    description: 'Herramienta digital (web y móvil) diseñada para optimizar el ajuste de insulina en pacientes hospitalizados.',
    responsableName: 'Ligia Patricia Laverde Jimenez',
    responsableRole: 'Médica Internista – Líder clínica y estratégica',
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_1.jpg',
    pdfPath: '/assets/pdf/proyecto_1.pdf',
    members: [
      {
        name: 'Ligia Patricia Laverde',
        role: 'Médica Internista – Endocrinóloga',
        expertise: 'Endocrinología clínica, manejo de diabetes intrahospitalaria, optimización de terapia insulínica.',
        bio: 'Médica con práctica asistencial desde 2009. Actualmente se desempeña en la Fundación Santa Fe de Bogotá, liderando la transformación digital en diabetes.'
      },
      {
        name: 'Juan Sebastián Mancera',
        role: 'Médico Internista – Neumólogo / Asesor Clínico',
        expertise: 'Medicina interna hospitalaria, neumología clínica y gestión en salud.',
        bio: 'Médico internista y neumólogo en el Hospital Militar y Clínica Marly. Cuenta con formación en gerencia hospitalaria, integrando clínica y gestión.'
      },
      {
        name: 'Mariangela Cardone',
        role: 'Estudiante de Medicina (VIII semestre)',
        expertise: 'Apoyo en investigación y validación de evidencia científica.',
        bio: 'Estudiante activa en proyectos de investigación en diabetes. Integra el grupo de interés y énfasis en diabetes de la Universidad de los Andes.'
      },
      {
        name: 'Carolina Ayala',
        role: 'Estudiante de Medicina (VIII semestre)',
        expertise: 'Apoyo en investigación y estructuración de contenidos.',
        bio: 'Estudiante de medicina enfocada en investigación en diabetes. Ha participado en el desarrollo de la herramienta desde fases tempranas.'
      }
    ]
  },
  {
    id: 2,
    name: 'VITALYS',
    tag: 'Responsable del Proyecto',
    description: 'Plataforma de acompañamiento en salud y cuidado domiciliario para adultos mayores, que integra entrega programada de medicamentos, seguimiento humano y conexión con servicios especializados.',
    responsableName: 'Erika Cristina Barragan Vilar',
    responsableRole: 'Administradora de Mercadeo – Gerente de Proyectos',
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_2.jpg',
    pdfPath: '/assets/pdf/proyecto_2.pdf',
    members: [
      {
        name: 'Erika Cristina Barragan Vilar',
        role: 'Administradora de Mercadeo / PMP & Scrum Master',
        expertise: 'Dirección y gestión de proyectos organizacionales.',
        bio: 'Cursa Especialización en Gerencia Organizacional de Proyectos en la Universidad El Bosque. Amplia experiencia liderando proyectos en retail.'
      }
    ]
  },
  {
    id: 3,
    name: 'CLINIWISE',
    tag: 'Responsable del Proyecto',
    description: 'Plataforma digital en la nube para profesionales de la salud que permite gestionar pacientes, citas, exámenes, diagnósticos e historiales clínicos mediante herramientas de IA y programación automatizada.',
    responsableName: 'Camilo Rojas Prieto',
    responsableRole: 'Profesional del Área Dental – Especialista en Gestión Empresarial',
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_3.jpg',
    pdfPath: '/assets/pdf/proyecto_3.pdf',
    members: [
      {
        name: 'Camilo Rojas Prieto',
        role: 'Especialista en Gestión / Product Manager',
        expertise: 'Desarrollo de software y product management en tecnología.',
        bio: 'Experiencia transversal en desarrollo de software y web enfocado en salud visual, sector público, educación y sector automotriz.'
      }
    ]
  },
  {
    id: 4,
    name: 'COLOMBIA BIOMEDICAL',
    tag: 'Equipo de la Empresa',
    description: 'Desarrollo de tecnología para el sector salud que integra monitoreo remoto, gestión médica y analítica de datos en un solo sistema para habilitar atención preventiva eficiente y continua.',
    responsableName: 'William Niño',
    responsableRole: 'Director General (CEO) – Diseñador de Software',
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_4.jpg',
    pdfPath: '/assets/pdf/proyecto_4.pdf',
    members: [
      {
        name: 'William Niño',
        role: 'Director General (CEO)',
        expertise: 'Comercialización de servicios tecnológicos y dirección de equipos.',
        bio: 'Tecnólogo ADSI con más de 10 años de experiencia comercial, 6 años en dirección de equipos de desarrollo y 8 años en programación de software.'
      },
      {
        name: 'Bruno Villalobos',
        role: 'Director de Tecnología (CTO)',
        expertise: 'Ingeniería Mecatrónica y desarrollo mecatrónico.',
        bio: 'Ingeniero ADSI y Mecatrónico con 6 años de experiencia dirigiendo equipos técnicos y 8 años de trayectoria en arquitectura y desarrollo de software.'
      },
      {
        name: 'Gaston Cardenas',
        role: 'Desarrollador de Software Senior',
        expertise: 'Desarrollo de software en múltiples tecnologías.',
        bio: 'Ingeniero de Sistemas ADSI con más de 15 años de experiencia diseñando e implementando soluciones tecnológicas corporativas.'
      }
    ]
  },
  {
    id: 5,
    name: 'GOODUTY',
    tag: 'Equipo del Proyecto',
    description: 'Plataforma digital de salud y bienestar que combina tecnología inteligente e interacción humana para brindar asistencia médica, soporte administrativo y soluciones de atención integral.',
    responsableName: 'Angie Jhoana Freire Angarita',
    responsableRole: 'Administradora de Empresas – Líder del Proyecto',
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_5.jpg',
    pdfPath: '/assets/pdf/proyecto_5.pdf',
    members: [
      {
        name: 'Angie Johana Freire',
        role: 'Administradora de Empresas',
        expertise: 'Administración en salud, marketing y gestión comercial.',
        bio: 'Más de 11 años de experiencia en la administración del sector salud, optimizando mercadeo y modelos de conversión comercial.'
      },
      {
        name: 'Cristian Aldana',
        role: 'Ingeniero de Software',
        expertise: 'Desarrollo Full Stack de software, apps y web.',
        bio: 'Desarrollador Full Stack con 5 años de trayectoria profesional construyendo arquitecturas digitales y aplicaciones móviles.'
      },
      {
        name: 'Andrea Castellanos',
        role: 'Administradora – Experta en Operación en Salud',
        expertise: 'Cobros y facturación de regímenes subsidiado y contributivo.',
        bio: 'Analista de cobros y recaudo con más de 7 años en la EPS Salud Total, especializada en optimización y control de operaciones médicas.'
      },
      {
        name: 'Laura Moncada',
        role: 'Médico General',
        expertise: 'Atención en urgencias y cuidado crítico del paciente.',
        bio: 'Médica general con experiencia en atención asistencial en urgencias y hospitalización médica dentro de la Clínica Colombia.'
      }
    ]
  },
  {
    id: 6,
    name: 'KUMPELS',
    tag: 'Responsable del Proyecto',
    description: 'Plataforma que integra inteligencia clínica, trazabilidad y análisis de datos en una infraestructura digital especializada en farmacia hospitalaria para mitigar malas dosificaciones.',
    responsableName: 'Kevin Leonardo Castañeda Villamil',
    responsableRole: 'Químico Farmacéutico – CEO de KUMPELS',
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_6.jpg',
    pdfPath: '/assets/pdf/proyecto_6.pdf',
    members: [
      {
        name: 'Kevin Leonardo Castañeda Villamil',
        role: 'CEO & Especialista en Gestión de Proyectos',
        expertise: 'Farmacia hospitalaria, propiedad intelectual e investigación.',
        bio: 'Examinador de patentes farmacéuticas en la SIC (5 años). Ha levantado financiación por $20.000 USD en capital semilla de investigación.'
      }
    ]
  },
  {
    id: 7,
    name: 'UNIVERSO FRACTAL',
    tag: 'Responsable del Proyecto',
    description: 'Modelo que combina producción sonora consciente, estímulos sensoriales, tecnología y narrativa transformadora para activar procesos de regulación emocional y salud mental preventiva.',
    responsableName: 'Roger Sneider Garcia Sabad',
    responsableRole: 'Tecnólogo en Sistemas – Líder de Desarrollo',
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_7.jpg',
    pdfPath: '/assets/pdf/proyecto_7.pdf',
    members: [
      {
        name: 'Roger Sneider Garcia Sabad',
        role: 'Líder Tecnológico y Creativo',
        expertise: 'Producción sonora consciente, estímulos sensoriales e integración.',
        bio: 'Desarrolla sistemas interactivos y sonoros para la salud mental preventiva, facilitando el acceso a espacios atractivos de regulación emocional.'
      }
    ]
  },
  {
    id: 8,
    name: 'STRATIA BY HIDRA TECH',
    tag: 'Equipo Consultor',
    description: 'Integración de inteligencia artificial aplicada a la transformación organizacional mediante consultoría estratégica, desarrollo tecnológico y liderazgo consciente para optimizar procesos clínicos.',
    responsableName: 'Sandra Arturo Pabon',
    responsableRole: 'Enfermera Profesional – Directora de Consultoría',
    audioEntrada: '/assets/audio/entrada_grupo_1.mp3',
    productImage: '/assets/img/producto_grupo_8.jpg',
    pdfPath: '/assets/pdf/proyecto_8.pdf',
    members: [
      {
        name: 'Sandra Arturo Pabón',
        role: 'Consultora Estratégica Organizacional',
        expertise: 'Inteligencia Artificial y gerencia de proyectos en salud.',
        bio: 'Enfermera profesional con más de 20 años de experiencia en la dirección y optimización de instituciones y procesos del sector salud.'
      },
      {
        name: 'Leopoldo Rosas',
        role: 'Consultor de Tecnología y Software',
        expertise: 'Arquitectura de software y proyectos tecnológicos.',
        bio: 'Ingeniero de software con más de 38 años de experiencia implementando sistemas de información y desarrollo de tecnología compleja.'
      },
      {
        name: 'Karina Gallop Andrade',
        role: 'Consultora de Finanzas y Analítica de IA',
        expertise: 'Transformación cultural, finanzas corporativas y analítica.',
        bio: 'Especialista en estructuración financiera y transformación digital de modelos de negocio con más de 30 años de experiencia.'
      },
      {
        name: 'Victor Manuel Esquivel',
        role: 'Consultor Estratégico de Rentabilidad con IA',
        expertise: 'Modelos financieros automatizados e inteligencia empresarial.',
        bio: 'Consultor sénior de rentabilidad con más de 40 años de trayectoria asesorando corporaciones en optimización y control financiero.'
      }
    ]
  }
];

export const AGENDA_ITEMS = [
  'Bienvenida',
  'Presentación HUB Emprendimiento',
  'Conferencia Área de Salud',
  'Presentación Equipo de Jurados',
  'Pitch Ronda 1',
  'Break',
  'Pitch Ronda 2',
  'Palabras de Agradecimiento',
  'Entrega de Certificados',
  'Proyecto Ganador',
  'Cierre'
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

export const AUDIO_VOLUMES = {
  ambientLoop: 0.18,
  walkup: 0.75,
  pitchLoop: 0.08,
  sfxTimesUp: 0.65,
  deliberationLoop: 0.10,
  winnerReveal: 0.85,
  fadeInMs: 2000,
  fadeOutMs: 1500,
};
