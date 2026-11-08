// Servicios de Vialengo. Se usan en Home, /services, /ai, llms.txt, Markdown y JSON-LD.
// Son los mismos cuatro bloques de la portada: para cambiar un servicio, cambiarlo aquí.

export type Solution = {
  id: string;
  /** Nombre de icono Lucide registrado en components/Icon.astro. */
  icon: 'Globe' | 'MapPin' | 'Share2' | 'MessageCircle' | 'CalendarCheck' | 'Star' | 'Workflow';
  title: string;
  /** Una frase para la portada, tarjetas y listados. */
  short: string;
  /** Párrafo para /services y /ai. */
  summary: string;
  includes: string[];
  /** Limitaciones o dependencias; se muestran siempre que existan. */
  depends?: string;
  /** Foto opcional en public/. Con null se muestra la captura vectorial de components/ServiceArt.astro.
   *  Hay fotos en reserva, generadas con IA, en ClinicOS_Work/Web_Vialengo/Imagenes_Servicios. */
  image: string | null;
};

export const solutions: Solution[] = [
  {
    id: 'diseno-web',
    icon: 'Globe',
    title: 'Diseño y actualización web',
    short: 'Creamos tu web desde cero o renovamos la que ya tienes para mostrar tu negocio y facilitar el contacto.',
    summary:
      'Creamos una web nueva o renovamos la que ya tienes, y mantenemos su información al día. Cuidamos cómo presenta tu negocio, cómo se ve en el móvil y el camino para que alguien contacte contigo.',
    includes: [
      'Web nueva o renovación de la actual, adaptada a tu negocio.',
      'Diseño pensado para el móvil y con un camino claro para contactar.',
      'Actualización de contenidos e información según lo acordado.',
      'Ajustes básicos para que los buscadores entiendan bien tu web.',
    ],
    depends:
      'Las posiciones en buscadores dependen de la competencia y de factores que no controlamos; no prometemos posiciones concretas.',
    image: null,
  },
  {
    id: 'redes-sociales',
    icon: 'Share2',
    title: 'Gestión de redes sociales',
    short: 'Planificamos y preparamos contenidos para mantener tus redes activas y coherentes con tu negocio.',
    summary:
      'Nos ocupamos del calendario y de preparar los contenidos a partir de lo que ocurre en tu negocio. Acordamos contigo el tono, el material necesario y quién revisa y publica.',
    includes: [
      'Calendario mensual de contenidos.',
      'Preparación de textos y propuestas de publicaciones.',
      'Uso de material real del negocio: fotos, novedades, equipo.',
      'Tono adaptado a tu negocio y a tu sector.',
    ],
    depends: 'Acordamos las redes, la frecuencia, el material que aporta el negocio y quién revisa y publica. La publicación es manual, con revisión humana.',
    image: null,
  },
  {
    id: 'google-business-profile',
    icon: 'MapPin',
    title: 'Google Business Profile',
    short: 'Optimizamos y mantenemos actualizado tu perfil de empresa en Google para mejorar la visibilidad de tu negocio en búsquedas locales y facilitar que los clientes te encuentren.',
    summary:
      'Optimizamos y mantenemos actualizado tu perfil de empresa en Google para mejorar la visibilidad de tu negocio en búsquedas locales y facilitar que los clientes te encuentren.',
    includes: [
      'Revisión y optimización del perfil: categorías, servicios, descripción y fotos.',
      'Actualización de horarios, datos de contacto y novedades.',
      'Seguimiento de reseñas y borradores de respuesta adaptados a tu tono.',
      'Ayuda para pedir reseñas a clientes satisfechos.',
    ],
    depends: 'Necesitamos acceso autorizado al perfil. Las actualizaciones se gestionan manualmente y las respuestas las revisa y publica siempre una persona. No prometemos posiciones concretas en Google.',
    image: null,
  },
  {
    id: 'chatbots-automatizacion',
    icon: 'MessageCircle',
    title: 'Chatbots y automatización',
    short: 'Automatizamos consultas y tareas habituales, por ejemplo mediante asistentes de WhatsApp, para ahorrar tiempo y organizar mejor la atención.',
    summary:
      'Un asistente de WhatsApp atiende las consultas habituales, recoge los datos de quien escribe y pasa la conversación a una persona del equipo cuando hace falta, también fuera de horario. Si hay otras tareas repetitivas que te quitan tiempo, estudiamos cómo automatizarlas.',
    includes: [
      'Respuestas a preguntas frecuentes por WhatsApp: horarios, ubicación, servicios.',
      'Recogida de solicitudes de cita y datos de contacto, también fuera de horario.',
      'Bandeja compartida y aviso al equipo cuando una conversación necesita a una persona.',
      'Conexión con Google Calendar, para negocios que lo usan.',
      'Estudio de otras automatizaciones según tus herramientas.',
    ],
    depends:
      'Requiere un número de WhatsApp Business conectado a la plataforma oficial de WhatsApp (Meta). El asistente sigue reglas definidas con cada negocio, no da consejos ni diagnósticos y no gestiona la agenda por su cuenta. La conexión con otros programas se estudia caso por caso.',
    image: null,
  },
];
