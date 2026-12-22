import type { DiagnosticDimensionKey } from "../lib/frappe";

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
  | "alert"
  | "heart";

export type NavItem = {
  label: string;
  href: string;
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
  visual: "booking" | "reservation" | "crm" | "reactivation" | "analytics";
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

export type DiagnosticGoal = {
  value: string;
  label: string;
};

export type StageWidgetTone = "blue" | "sky" | "red" | "white";

export type StageWidget = {
  value: string;
  label: string;
  icon: IconName;
  tone: StageWidgetTone;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "mid-right";
};

export type ShowcaseStep = {
  id: string;
  index: string;
  tab: string;
  title: string;
  description: string;
  screenshot: "inbox" | "agenda" | "crm" | "dashboard";
  kpis: Array<{
    value: string;
    label: string;
    icon: IconName;
    tone: StageWidgetTone;
  }>;
  signals: string[];
};

export type DemoMetric = {
  value: number;
  decimals: number;
  prefix: string;
  suffix: string;
  label: string;
  description: string;
  icon: IconName;
  tone: "blue" | "sky" | "red";
};

export type SimulatorDimension = {
  id: DiagnosticDimensionKey;
  title: string;
  question: string;
  icon: IconName;
  weak: string;
  recommendation: string;
  goal: string;
  priority: string;
};

export type SimulatorFloat = {
  label: string;
  value: string;
  icon: IconName;
  position: "one" | "two" | "three";
};

const env = import.meta.env;

const cleanUrl = (value: string | undefined, fallback: string) =>
  (value || fallback).trim().replace(/\/+$/, "");

export const siteUrl = cleanUrl(env.PUBLIC_SITE_URL, "https://trazocrecimiento.digital");
export const appUrl = cleanUrl(
  env.PUBLIC_FRAPPE_APP_URL,
  "https://demo.trazocrecimiento.digital",
);
export const diagnosticEndpoint = (env.PUBLIC_FRAPPE_API_ENDPOINT || "").trim();
export const turnstileSiteKey = (env.PUBLIC_TURNSTILE_SITE_KEY || "").trim();

export const site = {
  name: "Trazo",
  tagline: "Sistemas digitales de crecimiento",
  description:
    "Trazo combina plataforma de crecimiento (CRM, WhatsApp, agenda, automatización e IA) y estudio de marca y diseño gráfico para clínicas, estética y servicios especializados.",
  url: siteUrl,
  appUrl,
  diagnosticEndpoint,
  turnstileSiteKey,
  contact: {
    email: "contacto@trazocrecimiento.digital",
    whatsappUrl: "",
  },
  flags: {
    showClientLogos: false,
    showAuditedMetrics: false,
  },
  nav: [
    { label: "Servicios", href: "/servicios" },
    { label: "Planes", href: "/planes" },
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
        { label: "Servicios y estudio de marca", href: "/servicios" },
        { label: "Planes y paquetes", href: "/planes" },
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
      "Conectamos captación, WhatsApp, agenda, CRM, automatización e IA en una sola operación. Tecnología de producto para clínicas, estética y servicios especializados.",
    primaryCta: { label: "Agendar diagnóstico", href: "/diagnostico" },
    secondaryCta: { label: "Ver el sistema en acción", href: "#sistema" },
    stageLabel: "app.trazocrecimiento.digital/desk",
    stagePhoneLabel: "Reserva en línea, vista móvil",
    stageNote:
      "Capturas reales de la app con datos de demostración. No corresponden a información de clientes reales.",
    widgets: [
      {
        value: "16",
        label: "citas en agenda",
        icon: "calendar",
        tone: "sky",
        position: "top-right",
      },
      {
        value: "5",
        label: "conversaciones activas",
        icon: "message",
        tone: "blue",
        position: "bottom-right",
      },
      {
        value: "$4,13 M",
        label: "COP en citas atendidas",
        icon: "chart",
        tone: "red",
        position: "mid-right",
      },
    ] satisfies StageWidget[],
  },
  human: {
    kicker: "Lo humano primero",
    title: "La tecnología también sirve para mirar a los ojos.",
    description:
      "Detrás de cada cita hay una persona que quiere sentirse escuchada. Automatizamos lo repetitivo —mensajes, recordatorios, seguimientos— para que tu equipo recupere tiempo y presencia humana.",
    points: [
      "Menos tareas repetitivas, más conversaciones con contexto.",
      "La IA sugiere; tu equipo escucha, decide y acompaña.",
      "Tecnología cercana, que ordena sin imponerse.",
    ],
    quote: "Que la operación no te quite tiempo para escuchar.",
    quoteMeta: "El sistema trabaja para que tu equipo pueda estar presente.",
    link: { label: "Conoce cómo pensamos", href: "/nosotros" },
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
  demoData: {
    label: "Datos de demostración",
    source: "Entorno local de demostración · Clínica Sonrisa (datos ficticios)",
    disclaimer:
      "Estas cifras provienen del dataset de demostración usado para mostrar el producto. No representan clientes reales ni resultados auditados.",
    appointmentsTotal: 16,
    attended: 5,
    confirmed: 4,
    scheduled: 5,
    noShow: 1,
    cancelled: 1,
    leads: 16,
    deals: 8,
    conversations: 5,
    messages: 20,
    revenueEvents: 22,
    automationSuccess: 9,
    services: 8,
    locations: 2,
    attendedRevenue: 4130000,
    statusBars: [
      { label: "Agendada", value: 5, tone: "blue" },
      { label: "Atendida", value: 5, tone: "sky" },
      { label: "Confirmada", value: 4, tone: "skySoft" },
      { label: "No asistió", value: 1, tone: "muted" },
      { label: "Cancelada", value: 1, tone: "red" },
    ],
  },
  showcase: {
    kicker: "El sistema en acción",
    title: "Así se ve una operación que dejó de improvisar.",
    intro:
      "No es una suma de herramientas: es un recorrido continuo donde cada conversación, cita, oportunidad y dato alimenta el siguiente paso.",
    note: "Recorrido ilustrativo sobre el entorno de demostración de Trazo (Clínica Sonrisa, datos ficticios).",
    steps: [
      {
        id: "captacion",
        index: "01",
        tab: "Captación y conversación",
        title: "Capta y conversa sin perder el contexto.",
        description:
          "Los mensajes de WhatsApp, web y formularios llegan a una sola bandeja. La conversación conserva el historial, el interés y el siguiente paso.",
        screenshot: "inbox",
        kpis: [
          { value: "5", label: "conversaciones activas", icon: "message", tone: "sky" },
          { value: "20", label: "mensajes registrados", icon: "layers", tone: "blue" },
        ],
        signals: ["Bandeja omnicanal", "Canal WhatsApp", "Historial por contacto"],
      },
      {
        id: "agenda",
        index: "02",
        tab: "Agenda y citas",
        title: "La disponibilidad real se convierte en citas.",
        description:
          "Sedes, servicios, profesionales y reglas de horario trabajan juntos. La agenda evita cruces y hace visible cada estado: agendada, confirmada, atendida o cancelada.",
        screenshot: "agenda",
        kpis: [
          { value: "16", label: "citas en agenda", icon: "calendar", tone: "sky" },
          { value: "4", label: "confirmadas", icon: "check", tone: "blue" },
        ],
        signals: ["Multi-sede", "Reglas de disponibilidad", "Estados de cita"],
      },
      {
        id: "crm",
        index: "03",
        tab: "CRM y seguimiento",
        title: "Cada oportunidad avanza en un solo pipeline.",
        description:
          "Leads, contactos, organizaciones y negocios comparten una memoria comercial. El equipo sabe qué sigue, quién es responsable y en qué etapa está cada oportunidad.",
        screenshot: "crm",
        kpis: [
          { value: "8", label: "negocios en pipeline", icon: "pipeline", tone: "sky" },
          { value: "16", label: "leads registrados", icon: "target", tone: "blue" },
        ],
        signals: ["Pipeline comercial", "Responsables y tareas", "Historial unificado"],
      },
      {
        id: "analitica",
        index: "04",
        tab: "Datos y analítica",
        title: "Los datos cierran el ciclo y guían la decisión.",
        description:
          "Citas, conversiones y eventos de ingresos se reflejan en tableros claros. El equipo revisa qué canal y qué acción producen valor real.",
        screenshot: "dashboard",
        kpis: [
          { value: "$4,13 M", label: "COP en citas atendidas", icon: "chart", tone: "sky" },
          { value: "22", label: "eventos de ingresos", icon: "sparkles", tone: "blue" },
        ],
        signals: ["Tablero comercial", "Eventos de ingresos", "Lectura por estado"],
      },
    ] satisfies ShowcaseStep[],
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
        visual: "booking",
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
        visual: "reservation",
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
        visual: "crm",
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
        visual: "reactivation",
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
        visual: "analytics",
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
    kicker: "Datos en movimiento",
    title: "Los datos ya están ahí. Trazo los convierte en decisiones.",
    note: "Métricas del dataset de demostración · Clínica Sonrisa (datos ficticios).",
    disclaimer:
      "Cifras del entorno local de demostración de Trazo. No son resultados de clientes reales ni métricas auditadas.",
    chart: {
      title: "Citas por estado",
      subtitle: "Dataset demo · 16 citas registradas",
      max: 5,
      bars: [
        { label: "Agendada", value: 5, tone: "blue" },
        { label: "Atendida", value: 5, tone: "sky" },
        { label: "Confirmada", value: 4, tone: "skySoft" },
        { label: "No asistió", value: 1, tone: "muted" },
        { label: "Cancelada", value: 1, tone: "red" },
      ],
    },
    items: [
      {
        value: 16,
        decimals: 0,
        prefix: "",
        suffix: "",
        label: "citas en agenda",
        description: "Agenda demo con 2 sedes, 8 servicios y 2 profesionales.",
        icon: "calendar",
        tone: "blue",
      },
      {
        value: 5,
        decimals: 0,
        prefix: "",
        suffix: "",
        label: "citas atendidas",
        description: "Atenciones registradas que generaron evento de ingresos.",
        icon: "check",
        tone: "sky",
      },
      {
        value: 4.13,
        decimals: 2,
        prefix: "$",
        suffix: " M",
        label: "COP en citas atendidas",
        description: "Suma de ingresos asociada a las citas atendidas del demo.",
        icon: "chart",
        tone: "sky",
      },
      {
        value: 9,
        decimals: 0,
        prefix: "",
        suffix: "",
        label: "automatizaciones exitosas",
        description: "Ejecuciones correctas que generaron tareas de seguimiento.",
        icon: "workflow",
        tone: "blue",
      },
    ] satisfies DemoMetric[],
    capabilities: [
      { value: "4", label: "capas integradas" },
      { value: "3", label: "sectores base" },
      { value: "24/7", label: "reglas y automatización" },
      { value: "Modular", label: "de servicio a producto" },
    ],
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
    title: "Mide tu ciclo comercial. Recibe una ruta clara.",
    description:
      "Simula cómo funciona hoy tu operación en cuatro etapas y recibe una lectura inicial con el siguiente paso sugerido. Sin compromiso y sin formularios interminables.",
    slug: "diagnostico-crecimiento",
    bookingPath: "/book/agenda-clinica",
    simulator: {
      kicker: "Simulador de crecimiento",
      title: "Mide tu ciclo de cliente",
      description:
        "Ajusta cómo funciona hoy cada etapa de tu operación. El resultado y la prioridad sugerida se actualizan al instante.",
      sectorLabel: "Tu negocio",
      resultKicker: "Tu lectura inicial",
      levels: [
        { value: "No lo tengo", label: "No lo tengo", short: "Brecha", score: 0 },
        { value: "A mano", label: "A mano", short: "Manual", score: 1 },
        { value: "Automatizado", label: "Automatizado", short: "Conectado", score: 2 },
      ],
      defaults: {
        sector: "Salud",
        captar: "A mano",
        convertir: "A mano",
        gestionar: "A mano",
        fidelizar: "No lo tengo",
      },
      dimensions: [
        {
          id: "captar",
          title: "Captar",
          question: "¿Cómo llegan hoy tus oportunidades?",
          icon: "target",
          weak: "Hoy dependes de que el cliente te encuentre o te escriba primero.",
          recommendation:
            "Conecta web, formularios y WhatsApp en una sola entrada con contexto y respuesta oportuna.",
          goal: "Captar y convertir más oportunidades",
          priority: "Prioridad en captación",
        },
        {
          id: "convertir",
          title: "Convertir",
          question: "¿Qué pasa cuando alguien pregunta?",
          icon: "message",
          weak: "Las oportunidades se enfrían porque la respuesta y la calificación dependen de alguien disponible.",
          recommendation:
            "Automatiza la primera respuesta, ordena la calificación y propone el siguiente paso sin fricción.",
          goal: "Automatizar WhatsApp y agenda",
          priority: "Prioridad en conversión",
        },
        {
          id: "gestionar",
          title: "Gestionar",
          question: "¿Dónde vive la información del cliente?",
          icon: "pipeline",
          weak: "La información se dispersa entre chats, agenda y hojas de cálculo.",
          recommendation:
            "Unifica CRM, agenda, tareas y seguimiento en una sola memoria comercial.",
          goal: "Ordenar CRM y seguimiento",
          priority: "Prioridad en gestión",
        },
        {
          id: "fidelizar",
          title: "Fidelizar",
          question: "¿Qué pasa después de la cita o venta?",
          icon: "loop",
          weak: "Hoy se te escapan clientes que ya confían en ti.",
          recommendation:
            "Activa seguimiento post-servicio, recordatorios y reactivación respetando el tono de marca.",
          goal: "Explorar IA para atención",
          priority: "Prioridad en fidelización",
        },
      ] satisfies SimulatorDimension[],
      sectors: [
        { value: "Salud", label: "Salud y clínicas" },
        { value: "Estética", label: "Estética y spas" },
        { value: "Servicios especializados", label: "Servicios especializados" },
        { value: "Otro", label: "Otro" },
      ],
      resultLevels: [
        {
          min: 0,
          max: 2,
          label: "Operación reactiva",
          tone: "red",
          summary:
            "Hay mucho margen: ordenar y conectar las etapas críticas evita oportunidades perdidas.",
        },
        {
          min: 3,
          max: 5,
          label: "Operación manual",
          tone: "sky",
          summary:
            "El negocio ya funciona, pero depende del esfuerzo humano. Conectar las etapas es el siguiente salto.",
        },
        {
          min: 6,
          max: 8,
          label: "Operación conectada",
          tone: "blue",
          summary:
            "Buena base. El siguiente paso es unificar datos y sumar automatización e IA con reglas claras.",
        },
      ],
      allAuto: {
        priority: "Siguiente salto: escalar",
        recommendation:
          "Conecta analítica y agentes de IA con reglas claras para escalar sin perder control humano.",
        goal: "Integrar datos y analítica",
      },
      floaters: [
        { label: "Lead con contexto", value: "WhatsApp → CRM", icon: "message", position: "one" },
        { label: "Cita confirmada", value: "09:15 · Sede Chapinero", icon: "calendar", position: "two" },
        { label: "Seguimiento activo", value: "Post-cita · automático", icon: "loop", position: "three" },
      ] satisfies SimulatorFloat[],
    },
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
