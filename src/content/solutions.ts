// Soluciones de Vialengo. Se usan en Home, /services, /ai, llms.txt, Markdown y JSON-LD.
// Para añadir una solución basta con añadirla aquí.

export type Solution = {
  id: string;
  /** Nombre de icono Lucide registrado en components/Icon.astro. */
  icon: 'Globe' | 'MapPin' | 'Share2' | 'MessageCircle' | 'CalendarCheck' | 'Star' | 'Workflow';
  title: string;
  /** Una frase para tarjetas y listados. */
  short: string;
  /** Párrafo para /services y /ai. */
  summary: string;
  includes: string[];
  /** Limitaciones o dependencias; se muestran siempre que existan. */
  depends?: string;
};

export const solutions: Solution[] = [
  {
    id: 'presencia-digital',
    icon: 'Globe',
    title: 'Web y presencia digital',
    short: 'Creamos y mantenemos tu web para que explique bien tu negocio y sea fácil contactar.',
    summary:
      'Creamos o mejoramos tu web y mantenemos su información al día. Cuidamos cómo presenta tu negocio, cómo se ve en el móvil y el camino para que alguien contacte contigo.',
    includes: [
      'Creación o mejora de una web adaptada a tu negocio.',
      'Actualización de contenidos e información según el alcance acordado.',
      'Web sencilla, con la información útil y un camino claro para contactar.',
      'Posicionamiento local básico (SEO local).',
      'Revisión de cómo se ve el negocio en búsquedas y mapas.',
    ],
    depends:
      'Las posiciones en buscadores dependen de la competencia y de factores que no controlamos; no prometemos posiciones concretas.',
  },
  {
    id: 'redes-sociales',
    icon: 'Share2',
    title: 'Redes sociales',
    short: 'Planificamos y preparamos tus contenidos para mantener las redes activas y cuidadas.',
    summary:
      'Nos ocupamos del calendario y de preparar los contenidos a partir de lo que ocurre en tu negocio. Acordamos contigo el tono, el material necesario y quién revisa y publica, para mantener las redes al día.',
    includes: [
      'Calendario mensual de contenidos.',
      'Preparación de textos y propuestas de publicaciones.',
      'Reutilización de material real del negocio: fotos, novedades, equipo.',
      'Tono adaptado a tu negocio y a tu sector.',
    ],
    depends: 'Acordamos las redes, la frecuencia, el material que aporta el negocio y quién revisa y publica. La publicación es manual, con revisión humana.',
  },
  {
    id: 'whatsapp-atencion',
    icon: 'MessageCircle',
    title: 'WhatsApp y atención',
    short: 'Respuestas a preguntas frecuentes, recogida de solicitudes y conversaciones ordenadas.',
    summary:
      'Un asistente de WhatsApp atiende las consultas habituales, recoge los datos de quien escribe y pasa la conversación a una persona del equipo cuando hace falta, también fuera de horario.',
    includes: [
      'Respuestas a preguntas frecuentes: horarios, ubicación, servicios.',
      'Recogida de solicitudes y datos de contacto.',
      'Atención fuera del horario del negocio.',
      'Bandeja compartida para que el equipo continúe la conversación.',
      'Aviso al negocio cuando una conversación necesita a una persona.',
    ],
    depends:
      'Requiere un número de WhatsApp Business conectado a la plataforma oficial de WhatsApp (Meta). El asistente sigue reglas definidas con cada negocio; no da consejos ni diagnósticos.',
  },
  {
    id: 'citas-agenda',
    icon: 'CalendarCheck',
    title: 'Citas y agenda',
    short: 'Solicitudes de cita y conexión con tu agenda o sistema actual cuando es posible.',
    summary:
      'Recogemos las solicitudes de cita por WhatsApp y las llevamos a tu forma de trabajar: o bien el equipo propone el horario, o bien se conecta con tu agenda cuando es técnicamente posible.',
    includes: [
      'Solicitudes de cita ordenadas, con los datos necesarios para gestionarlas.',
      'Modo asistido: el equipo propone el horario y confirma la cita.',
      'Consulta de disponibilidad y creación de citas en Google Calendar, para negocios que lo usan.',
      'Estudio de la conexión con otros programas de agenda o gestión.',
    ],
    depends:
      'La conexión con otros programas depende de que ofrezcan acceso técnico y de una valoración previa. No hay una integración universal: se estudia caso por caso.',
  },
  {
    id: 'reputacion',
    icon: 'Star',
    title: 'Google y reputación',
    short: 'Cuidamos tu ficha de Google Business y las respuestas a las reseñas de tus clientes.',
    summary:
      'Mantenemos la información de tu ficha de Google Business y te ayudamos a cuidar tu reputación. Revisamos las reseñas y preparamos respuestas con el tono de tu negocio, siempre revisadas por una persona.',
    includes: [
      'Revisión y actualización manual de la ficha de Google Business.',
      'Seguimiento de reseñas de Google.',
      'Borradores de respuesta adaptados al tono del negocio.',
      'Ayuda para pedir reseñas a clientes satisfechos.',
    ],
    depends: 'Necesitamos acceso autorizado a la ficha. Las actualizaciones se gestionan manualmente; las respuestas las revisa y publica siempre una persona.',
  },
  {
    id: 'automatizacion-ia',
    icon: 'Workflow',
    title: 'Soluciones a medida',
    short: 'Estudiamos otras necesidades digitales y cómo resolver tareas que te quitan tiempo.',
    summary:
      'Si necesitas algo más, lo estudiamos contigo: mejorar un proceso, conectar herramientas o desarrollar una solución sencilla. Primero valoramos su utilidad y viabilidad; después acordamos el alcance y el presupuesto.',
    includes: [
      'Valoración de necesidades digitales fuera de los servicios habituales.',
      'Propuesta de herramientas, automatizaciones o desarrollos según viabilidad.',
      'Estudio de avisos y seguimientos según las herramientas disponibles.',
      'IA para borradores de reseñas y publicaciones, siempre con revisión humana.',
      'Medición básica: conversaciones, solicitudes y citas.',
    ],
    depends:
      'La IA no gestiona la agenda ni responde sola a los clientes: se usa para preparar borradores que revisa una persona.',
  },
];

// Los cuatro servicios que se presentan en la portada (bloque «De qué nos encargamos»).
// `image`: ruta en public/ cuando haya fotografía propia o con licencia; con null se muestra el icono.
export const homeServices = [
  {
    title: 'Diseño y actualización web',
    text: 'Creamos tu web desde cero o renovamos la que ya tienes para mostrar tu negocio y facilitar el contacto.',
    icon: 'Globe',
    link: 'presencia-digital',
    image: null as string | null,
  },
  {
    title: 'Gestión de redes sociales',
    text: 'Planificamos y preparamos contenidos para mantener tus redes activas y coherentes con tu negocio.',
    icon: 'Share2',
    link: 'redes-sociales',
    image: null as string | null,
  },
  {
    title: 'Posicionamiento web (SEO)',
    text: 'Mejoramos tu presencia en buscadores para facilitar que tus clientes potenciales te encuentren.',
    icon: 'Search',
    link: 'reputacion',
    image: null as string | null,
  },
  {
    title: 'Chatbots y automatización',
    text: 'Automatizamos consultas y tareas habituales, por ejemplo mediante asistentes de WhatsApp, para ahorrar tiempo y organizar mejor la atención.',
    icon: 'MessageCircle',
    link: 'whatsapp-atencion',
    image: null as string | null,
  },
] as const;
