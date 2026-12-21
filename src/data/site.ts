export type IconName =
  | "brand"
  | "layers"
  | "target"
  | "message"
  | "calendar"
  | "pipeline"
  | "loop"
  | "chart"
  | "sparkles"
  | "workflow"
  | "database"
  | "arrow-right"
  | "arrow-up-right"
  | "check"
  | "lock"
  | "menu"
  | "close"
  | "chevron-down"
  | "clock"
  | "mail"
  | "shield"
  | "send"
  | "alert";

export type NavItem = {
  label: string;
  href: string;
};

export type NarrativeLayer = {
  index: string;
  id: string;
  title: string;
  description: string;
  signals: string[];
};

export type BentoSystem = {
  id: string;
  index: string;
  title: string;
  description: string;
  bullets: string[];
  icon: IconName;
  href: string;
  span: "7" | "5" | "4";
  tone: "white" | "soft" | "sky";
};

export type FlowStep = {
  id: string;
  label: string;
  title: string;
  description: string;
  customer: string;
  message: string;
  extraction: Array<{ label: string; value: string }>;
  workflow: string[];
  status: string;
  meta: string;
};

export type Industry = {
  id: "salud" | "estetica" | "servicios";
  name: string;
  shortName: string;
  description: string;
  headline: string;
  challenges: string[];
  flow: string[];
  deliverables: string[];
  note?: string;
};

export type SystemLayer = {
  id: string;
  index: string;
  name: string;
  summary: string;
  problem: string;
  includes: string[];
  integration: string;
  outcome: string;
  icon: IconName;
};

export type MethodStep = {
  index: string;
  title: string;
  description: string;
  output: string;
};

export type Metric = {
  value: string;
  label: string;
  description: string;
};

export type DiagnosticGoal = {
  value: string;
  label: string;
};

const env = import.meta.env;

const cleanUrl = (value: string | undefined, fallback: string) =>
  (value || fallback).trim().replace(/\/+$/, "");

export const siteUrl = cleanUrl(env.PUBLIC_SITE_URL, "https://trazocrecimiento.digital");
export const appUrl = cleanUrl(
  env.PUBLIC_FRAPPE_APP_URL,
  "https://app.trazocrecimiento.digital",
);
export const diagnosticEndpoint = (env.PUBLIC_FRAPPE_API_ENDPOINT || "").trim();
export const turnstileSiteKey = (env.PUBLIC_TURNSTILE_SITE_KEY || "").trim();

export const site = {
  name: "Trazo",
  tagline: "Sistemas digitales de crecimiento",
  description:
    "Trazo convierte ideas y negocios en sistemas digitales capaces de captar, convertir, agendar y fidelizar. Estrategia, marca, tecnología, automatización e IA para clínicas, centros de estética y servicios especializados.",
  url: siteUrl,
  appUrl,
  diagnosticEndpoint,
  turnstileSiteKey,
  contact: {
    email: "ceomiguel@trazocrecimiento.digital",
    whatsappUrl: "",
  },
  flags: {
    showClientLogos: false,
    showAuditedMetrics: false,
  },
  nav: [
    { label: "Sistemas", href: "/sistemas" },
    { label: "Industrias", href: "/industrias" },
    { label: "Casos", href: "/casos" },
    { label: "Nosotros", href: "/nosotros" },
  ] satisfies NavItem[],
  footerNav: [
    {
      title: "Explorar",
      links: [
        { label: "Inicio", href: "/" },
        { label: "Sistemas", href: "/sistemas" },
        { label: "Industrias", href: "/industrias" },
        { label: "Casos", href: "/casos" },
        { label: "Nosotros", href: "/nosotros" },
      ],
    },
    {
      title: "Sectores",
      links: [
        { label: "Salud y clínicas", href: "/industrias#salud" },
        { label: "Estética y spas médicos", href: "/industrias#estetica" },
        { label: "Servicios especializados", href: "/industrias#servicios" },
      ],
    },
    {
      title: "Empezar",
      links: [
        { label: "Agendar diagnóstico", href: "/diagnostico" },
        { label: "Ingresar a la app", href: appUrl },
      ],
    },
  ] satisfies Array<{ title: string; links: NavItem[] }>,
  hero: {
    badge: "Sistemas digitales de crecimiento",
    title: "De la improvisación a un sistema que crece.",
    titleLines: ["De la improvisación", "a un sistema", "que crece."],
    subtitle:
      "Estrategia, marca, tecnología, automatización e IA diseñadas para clínicas, centros de estética y servicios especializados.",
    primaryCta: { label: "Agendar diagnóstico", href: "/diagnostico" },
    secondaryCta: { label: "Ver cómo funciona", href: "#sistema" },
    mockupLabel:
      "Representación del sistema Trazo: un lead entra por WhatsApp, la IA lo califica, se confirma una cita y se registra en analítica.",
  },
  trust: {
    items: [
      {
        title: "Salud y clínicas",
        description: "Captación, agenda y seguimiento para clínicas y consultorios.",
      },
      {
        title: "Estética y spas médicos",
        description: "Valoración, continuidad y reactivación con criterio de marca.",
      },
      {
        title: "Servicios especializados",
        description: "Arquitecturas comerciales a medida para servicios profesionales.",
      },
      {
        title: "Automatización e IA",
        description: "Tecnología aplicada con reglas claras y control humano.",
      },
    ],
  },
  narrative: {
    quote: "Crecer no es avanzar sin rumbo. Es trazar el camino correcto.",
    intro:
      "Conectamos estrategia, marca, tecnología, automatización e IA para convertir oportunidades en resultados. No sumamos herramientas aisladas: diseñamos un sistema que responde, agenda y aprende.",
    layers: [
      {
        index: "01",
        id: "estrategia",
        title: "Estrategia y marca",
        description:
          "Antes de automatizar, definimos a dónde vamos y cómo queremos que nos elijan. La marca y la oferta ordenan cada punto de contacto.",
        signals: ["Propuesta de valor", "Identidad aplicada", "Recorrido del cliente"],
      },
      {
        index: "02",
        id: "captacion",
        title: "Captación",
        description:
          "Cada canal tiene un propósito. Diseñamos la presencia digital y los puntos de entrada para que el interés llegue ordenado y con contexto.",
        signals: ["Sitio y landings", "Contenido y pauta", "Formularios y diagnóstico"],
      },
      {
        index: "03",
        id: "automatizacion",
        title: "Automatización e IA",
        description:
          "La operación responde incluso cuando el equipo no puede. La IA sugiere, las reglas autorizan y las personas mantienen el control.",
        signals: ["WhatsApp y correo conectados", "Agente IA con aprobación", "Citas y seguimiento"],
      },
      {
        index: "04",
        id: "datos",
        title: "Datos y retención",
        description:
          "Cada interacción deja una señal útil. El CRM, la agenda y la analítica convierten conversaciones en decisiones y relaciones que continúan.",
        signals: ["CRM y pipeline", "Seguimiento y reactivación", "Analítica de conversión"],
      },
    ] satisfies NarrativeLayer[],
  },
  bento: {
    title: "Una arquitectura modular para todo el recorrido.",
    description:
      "Cinco sistemas que se integran entre sí. Puedes empezar por el cuello de botella más costoso y activar nuevas capas a medida que el negocio crece.",
    items: [
      {
        id: "captacion-marca",
        index: "01",
        title: "Captación y marca",
        description:
          "Una presencia que explica tu valor en segundos y convierte la atención en una conversación con contexto.",
        bullets: [
          "Identidad y mensaje aplicados",
          "Sitio y experiencia web",
          "Contenido y pauta conectados",
        ],
        icon: "target",
        href: "/sistemas#estrategia-marca",
        span: "7",
        tone: "soft",
      },
      {
        id: "conversion-reservas",
        index: "02",
        title: "Conversión web y reservas",
        description:
          "Del interés a la cita con la menor fricción posible: formularios claros, disponibilidad real y confirmaciones oportunas.",
        bullets: ["Landings y formularios multipaso", "Reserva online", "Confirmaciones y recordatorios"],
        icon: "calendar",
        href: "/sistemas#captacion-conversion",
        span: "5",
        tone: "sky",
      },
      {
        id: "crm-gestion",
        index: "03",
        title: "CRM y gestión de pacientes/clientes",
        description:
          "Una sola memoria comercial para que cada persona del equipo sepa qué sigue y ningún contacto quede sin respuesta.",
        bullets: ["Leads, contactos y pipeline", "Tareas y responsables", "Historial omnicanal"],
        icon: "pipeline",
        href: "/sistemas#crm-agenda",
        span: "4",
        tone: "white",
      },
      {
        id: "fidelizacion",
        index: "04",
        title: "Fidelización y reactivación",
        description:
          "La relación no termina con la cita. Secuencias y campañas mantienen la continuidad sin sonar automático.",
        bullets: ["Secuencias multicanal", "Campañas de reactivación", "Seguimiento post-servicio"],
        icon: "loop",
        href: "/sistemas#automatizacion-ia",
        span: "4",
        tone: "soft",
      },
      {
        id: "analitica",
        index: "05",
        title: "Analítica en tiempo real",
        description:
          "Señales para decidir dónde invertir tiempo y presupuesto, con trazabilidad de cada origen y cada conversión.",
        bullets: ["Tablero comercial", "Origen y conversión", "Alertas y trazabilidad"],
        icon: "chart",
        href: "/sistemas#datos-analitica",
        span: "4",
        tone: "white",
      },
    ] satisfies BentoSystem[],
  },
  ai: {
    eyebrow: "Capa de automatización e IA",
    title: "Tu operación responde y agenda incluso cuando cierras.",
    description:
      "Un agente conectado al contexto de cada contacto califica, propone horarios y activa seguimientos. El equipo mantiene el control: la IA sugiere, las reglas de negocio autorizan y las personas deciden.",
    note: "Simulación ilustrativa. Las reglas reales se configuran según cada negocio y los envíos sensibles requieren aprobación humana.",
    steps: [
      {
        id: "califica",
        label: "WhatsApp IA califica lead",
        title: "El lead llega y la conversación empieza con contexto.",
        description:
          "Responde preguntas frecuentes, identifica la necesidad, la sede y la disponibilidad. Si hace falta criterio humano, lo deriva con claridad.",
        customer: "Contacto · WhatsApp",
        message: "Hola, busco una valoración de ortodoncia esta semana.",
        extraction: [
          { label: "Interés", value: "Ortodoncia" },
          { label: "Sede", value: "Chapinero" },
          { label: "Disponibilidad", value: "Esta semana" },
        ],
        workflow: ["Mensaje entrante", "Respuesta asistida", "Datos estructurados"],
        status: "Lead calificado",
        meta: "Regla activada · 24/7",
      },
      {
        id: "agenda",
        label: "Confirma cita en agenda",
        title: "La disponibilidad real se convierte en una cita confirmada.",
        description:
          "Consulta reglas de horario, servicios y profesionales; propone opciones concretas y registra la cita en la agenda correcta.",
        customer: "Contacto · WhatsApp",
        message: "¿Tienes espacio el jueves en la mañana?",
        extraction: [
          { label: "Fecha", value: "Jueves · 10:30" },
          { label: "Profesional", value: "Andrés Mejía" },
          { label: "Sede", value: "Chapinero" },
        ],
        workflow: ["Disponibilidad consultada", "Horario propuesto", "Cita confirmada"],
        status: "Cita confirmada",
        meta: "Agenda sincronizada · Sin doble reserva",
      },
      {
        id: "sincroniza",
        label: "Sincroniza CRM y analítica",
        title: "La conversación deja de perderse y se vuelve información útil.",
        description:
          "El contacto, la oportunidad y el origen se actualizan una sola vez. El equipo ve la historia completa y el tablero refleja lo que está pasando.",
        customer: "Sistema · Evento interno",
        message: "Cita confirmada y datos de contacto listos para el equipo.",
        extraction: [
          { label: "Contacto", value: "Registro único" },
          { label: "Etapa", value: "Calificado" },
          { label: "Origen", value: "WhatsApp" },
        ],
        workflow: ["CRM actualizado", "Evento de ingresos", "Tablero actualizado"],
        status: "Sincronizado",
        meta: "Trazabilidad completa · Sin duplicados",
      },
      {
        id: "seguimiento",
        label: "Activa seguimiento post-cita",
        title: "La relación continúa después de la atención.",
        description:
          "Programa recordatorios, tareas de seguimiento y oportunidades de reactivación respetando los tiempos y el tono de la marca.",
        customer: "Seguimiento · Multicanal",
        message: "Gracias por tu visita. ¿Cómo te sentiste con la atención?",
        extraction: [
          { label: "Regla", value: "Post-cita" },
          { label: "Próximo paso", value: "Control" },
          { label: "Canal", value: "WhatsApp / correo" },
        ],
        workflow: ["Tarea de seguimiento", "Recordatorio programado", "Reactivación futura"],
        status: "Seguimiento activo",
        meta: "Supresión al responder · Control humano",
      },
    ] satisfies FlowStep[],
  },
  industries: [
    {
      id: "salud",
      name: "Salud y clínicas",
      shortName: "Salud",
      description:
        "Clínicas dentales, consultorios y centros médicos privados que necesitan ordenar la captación sin perder calidez.",
      headline: "Atención humana, operación ordenada.",
      challenges: [
        "Mensajes de WhatsApp repartidos entre varias personas y horarios.",
        "Citas que se caen por falta de confirmación y seguimiento.",
        "Información del paciente dispersa entre agenda, chat y hojas de cálculo.",
      ],
      flow: [
        "Captación desde web, formularios y WhatsApp en un solo lugar.",
        "Agenda con sedes, servicios y disponibilidad real.",
        "Confirmación, recordatorio y gestión de la cita sin fricción.",
        "Seguimiento posterior y reactivación responsable.",
      ],
      deliverables: [
        "CRM y pipeline comercial",
        "Agenda y reserva online",
        "Bandeja omnicanal",
        "Automatizaciones con aprobación humana",
        "Tablero de conversión",
      ],
      note: "Trazo ordena la operación comercial alrededor de la atención. No realiza diagnóstico clínico ni reemplaza la historia médica.",
    },
    {
      id: "estetica",
      name: "Estética y spas médicos",
      shortName: "Estética",
      description:
        "Centros estéticos y spas médicos donde la experiencia, la continuidad y el tono de marca pesan tanto como la captación.",
      headline: "Una marca consistente en cada punto de contacto.",
      challenges: [
        "Leads que preguntan por precio y se pierden antes de la valoración.",
        "Servicios con alta rotación de interés y poca continuidad post-tratamiento.",
        "Múltiples canales sin una vista única del cliente.",
      ],
      flow: [
        "Diagnóstico y segmentación por interés desde la primera conversación.",
        "Agenda con valoración y servicios diferenciados.",
        "Seguimiento post-tratamiento y campañas de reactivación.",
        "Contenido y automatización con el tono de la marca.",
      ],
      deliverables: [
        "Marca y presencia digital",
        "Reserva online y formularios",
        "CRM de contactos y oportunidades",
        "Secuencias y campañas",
        "Analítica de retorno",
      ],
    },
    {
      id: "servicios",
      name: "Servicios especializados",
      shortName: "Servicios",
      description:
        "Negocios de servicios profesionales y servicios para mascotas con procesos comerciales que requieren una arquitectura a medida.",
      headline: "Procesos a medida, sin perder la esencia del negocio.",
      challenges: [
        "Procesos comerciales hechos a la medida que dependen de personas clave.",
        "Presupuestos y seguimientos sin un registro central.",
        "Dificultad para saber qué canal realmente convierte.",
      ],
      flow: [
        "Diseño del recorrido desde el primer contacto.",
        "Captación y cualificación según los criterios del negocio.",
        "CRM y automatizaciones adaptadas al servicio.",
        "Tablero operativo para decisiones.",
      ],
      deliverables: [
        "Arquitectura comercial",
        "Web y captación",
        "CRM y automatizaciones",
        "Integraciones puntuales",
        "Medición y mejora continua",
      ],
    },
  ] satisfies Industry[],
  metrics: {
    title: "Una arquitectura pensada para operar, no solo para presentarse.",
    note: "Indicadores de arquitectura y enfoque. No son métricas de clientes ni promesas comerciales.",
    items: [
      {
        value: "4",
        label: "capas",
        description:
          "Estrategia, captación, operación y datos trabajando como una sola arquitectura.",
      },
      {
        value: "3",
        label: "sectores",
        description:
          "Salud, estética y servicios especializados; mismos principios, soluciones a medida.",
      },
      {
        value: "24/7",
        label: "atención automatizada",
        description:
          "Reglas y agentes preparados para responder y ordenar oportunidades fuera de horario.",
      },
      {
        value: "Modular",
        label: "de servicio a producto",
        description:
          "Cada implementación se apoya en componentes reutilizables que evolucionan con el negocio.",
      },
    ] satisfies Metric[],
  },
  method: {
    title: "Método Trazo: cuatro pasos para pasar de la intención a la operación.",
    description:
      "Sin proyectos eternos ni cajas negras. Avanzamos por etapas verificables, con entregables que el equipo puede usar desde el primer día.",
    steps: [
      {
        index: "01",
        title: "Diagnóstico",
        description:
          "Escuchamos, revisamos el recorrido actual y detectamos los cuellos de botella que frenan ingresos.",
        output: "Mapa de oportunidades",
      },
      {
        index: "02",
        title: "Diseño",
        description:
          "Definimos la arquitectura: marca, canales, agenda, CRM, automatizaciones y datos.",
        output: "Plan de sistema",
      },
      {
        index: "03",
        title: "Construcción",
        description:
          "Implementamos por etapas, con entregables usables y control humano en las decisiones sensibles.",
        output: "Sistema en operación",
      },
      {
        index: "04",
        title: "Escala",
        description:
          "Medimos, ajustamos y activamos nuevas capacidades según el crecimiento real.",
        output: "Mejora continua",
      },
    ] satisfies MethodStep[],
  },
  finalCta: {
    title: "Dejemos de improvisar. Tracemos tu siguiente etapa.",
    description:
      "Un diagnóstico breve para entender tu operación actual, detectar oportunidades y definir una ruta clara.",
    cta: { label: "Solicitar diagnóstico de crecimiento", href: "/diagnostico" },
    secondary: { label: "Ingresar a la app", href: appUrl },
  },
  systemLayers: [
    {
      id: "estrategia-marca",
      index: "01",
      name: "Estrategia y marca",
      summary: "La base para que cada acción comercial tenga dirección y sea reconocible.",
      problem:
        "Sin una propuesta clara y un mensaje consistente, más canales solo multiplican ruido.",
      includes: [
        "Definición de propuesta de valor y mensaje.",
        "Identidad visual aplicada a los puntos de contacto digitales.",
        "Recorrido del cliente y prioridades comerciales.",
        "Guía práctica de tono y contenido.",
      ],
      integration:
        "Alineamos la identidad con las herramientas donde operará el negocio, sin rehacer sistemas existentes.",
      outcome: "Un negocio comprensible, coherente y fácil de elegir.",
      icon: "brand",
    },
    {
      id: "captacion-conversion",
      index: "02",
      name: "Captación y conversión web",
      summary:
        "Web, formularios y reserva trabajando como una ruta clara hacia la cita o la conversación.",
      problem:
        "Un sitio que no explica, no orienta y no captura deja pasar al interesado aunque reciba visitas.",
      includes: [
        "Sitio y landings orientados a conversión.",
        "Formularios de diagnóstico y cualificación.",
        "Reserva online con sedes, servicios y disponibilidad.",
        "Contenido y pauta conectados a medición.",
      ],
      integration:
        "Conectamos la web y los formularios con CRM y agenda por API, sin duplicar registros.",
      outcome: "Menos pasos manuales entre el interés y la oportunidad.",
      icon: "target",
    },
    {
      id: "crm-agenda",
      index: "03",
      name: "CRM, agenda y operación",
      summary:
        "Una sola memoria comercial y operativa para que nada quede en chats o cuadernos.",
      problem:
        "Leads dispersos, citas en calendarios personales y poca visibilidad del trabajo del equipo.",
      includes: [
        "CRM con leads, contactos, organizaciones y pipeline.",
        "Agenda propia con sedes, servicios y tarifas.",
        "Bandeja omnicanal para WhatsApp, correo y web.",
        "Tareas y responsabilidades del equipo.",
      ],
      integration:
        "Trabaja sobre Frappe CRM y nuestra capa de operaciones; conecta con herramientas existentes sin duplicar la fuente de verdad.",
      outcome: "Seguimiento visible y equipo alineado.",
      icon: "pipeline",
    },
    {
      id: "automatizacion-ia",
      index: "04",
      name: "Automatización, fidelización e IA",
      summary: "Respuestas y seguimientos consistentes sin perder el control humano.",
      problem:
        "Mensajes repetitivos, seguimientos olvidados y oportunidades que se enfrían antes de volver.",
      includes: [
        "Agentes IA en modo sugerencia con aprobación humana.",
        "Automatizaciones por eventos y tareas de seguimiento.",
        "Secuencias multicanal y campañas de reactivación.",
        "Memoria contextual por contacto.",
      ],
      integration:
        "La IA es una capa reemplazable: usa proveedores autorizados y herramientas explícitas, con respaldo en reglas y atención humana.",
      outcome: "Atención más rápida y continuidad en cada etapa.",
      icon: "sparkles",
    },
    {
      id: "datos-analitica",
      index: "05",
      name: "Datos y analítica",
      summary: "Señales para decidir dónde invertir tiempo y presupuesto.",
      problem:
        "Sin datos confiables, las decisiones comerciales dependen de intuición o reportes manuales.",
      includes: [
        "Tablero comercial con oportunidades, citas e ingresos.",
        "Atribución de origen y conversión por canal.",
        "Alertas de inactividad y seguimiento.",
        "Trazabilidad de eventos y auditoría.",
      ],
      integration:
        "Unificamos eventos de CRM, agenda, mensajería y automatización en métricas comparables.",
      outcome: "Decisiones basadas en el recorrido real.",
      icon: "chart",
    },
  ] satisfies SystemLayer[],
  diagnostic: {
    title: "Cuéntanos dónde está tu operación hoy.",
    description:
      "Unas preguntas concretas nos permiten entender tu contexto y preparar una primera conversación útil. Sin compromiso y sin formularios interminables.",
    steps: [
      {
        index: "01",
        title: "Revisamos tu contexto",
        description:
          "Leemos tu diagnóstico y observamos el recorrido actual de captación, agenda y seguimiento.",
      },
      {
        index: "02",
        title: "Conversamos",
        description:
          "Agendamos una sesión breve para profundizar en objetivos, cuellos de botella y prioridades.",
      },
      {
        index: "03",
        title: "Proponemos una ruta",
        description:
          "Recibes una recomendación de arquitectura y siguientes pasos, ajustada a tu etapa y recursos.",
      },
    ],
    goals: [
      { value: "Captar y convertir más oportunidades", label: "Captar y convertir más oportunidades" },
      { value: "Ordenar CRM y seguimiento", label: "Ordenar CRM y seguimiento" },
      { value: "Automatizar WhatsApp y agenda", label: "Automatizar WhatsApp y agenda" },
      { value: "Diseñar o renovar mi presencia digital", label: "Diseñar o renovar mi presencia digital" },
      { value: "Integrar datos y analítica", label: "Integrar datos y analítica" },
      { value: "Explorar IA para atención", label: "Explorar IA para atención" },
      { value: "Otro", label: "Otro" },
    ] satisfies DiagnosticGoal[],
  },
} as const;

export const navLinks = site.nav;
