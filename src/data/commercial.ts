import type { IconName } from "./site";

export type PlanId = "esencial" | "crecimiento" | "elite" | "empresarial";

export type PlanLimit = { label: string; value: string };

export type PlatformPlan = {
  id: PlanId;
  name: string;
  kicker: string;
  description: string;
  idealFor: string;
  monthly: number | null;
  annualMonthly: number | null;
  setup: string;
  setupValue: number | null;
  featured?: boolean;
  highlights: string[];
  limits: PlanLimit[];
  ctaLabel: string;
};

const copFormatter = new Intl.NumberFormat("es-CO");

export const formatCop = (value: number): string => `$${copFormatter.format(value)}`;

const ANNUAL_DISCOUNT = 0.85;

const annualMonthly = (monthly: number) => Math.round(monthly * ANNUAL_DISCOUNT);

export const PLATFORM_PLANS: PlatformPlan[] = [
  {
    id: "esencial",
    name: "Esencial",
    kicker: "Para empezar con orden",
    description:
      "Ordena la captación, la agenda y WhatsApp con un equipo pequeño, sin hojas de cálculo ni chats dispersos.",
    idealFor:
      "Consultorio pequeño o profesional independiente con 1 sede y un equipo de 1 a 3 personas.",
    monthly: 590000,
    annualMonthly: annualMonthly(590000),
    setup: formatCop(790000),
    setupValue: 790000,
    highlights: [
      "CRM y pipeline comercial",
      "Agenda, sedes y reservas online",
      "Bandeja y WhatsApp en 1 número",
      "Formulario público y correo/SMTP",
      "Hasta 2 automatizaciones esenciales",
      "Reporte comercial básico",
    ],
    limits: [
      { label: "Usuarios", value: "3" },
      { label: "Sedes", value: "1" },
      { label: "WhatsApp", value: "1 número" },
      { label: "Agentes IA", value: "0" },
      { label: "Automatizaciones", value: "Hasta 2" },
      { label: "Calendarios públicos", value: "1" },
      { label: "Formularios", value: "1" },
      { label: "Secuencias", value: "No incluye" },
      { label: "Campañas", value: "No incluye" },
      { label: "Soporte", value: "Estándar" },
    ],
    ctaLabel: "Empezar con Esencial",
  },
  {
    id: "crecimiento",
    name: "Crecimiento",
    kicker: "El favorito de clínicas con equipo comercial",
    description:
      "Opera el ciclo completo con multi-número, seguimiento sistemático, campañas e IA sugerida con control humano.",
    idealFor:
      "Clínica mediana con recepción o equipo comercial, de 1 a 3 sedes, que necesita convertir y hacer seguimiento.",
    monthly: 1190000,
    annualMonthly: annualMonthly(1190000),
    setup: formatCop(1490000),
    setupValue: 1490000,
    featured: true,
    highlights: [
      "Todo lo de Esencial",
      "WhatsApp multi-número",
      "Secuencias multicanal y campañas",
      "Automatizaciones avanzadas",
      "Hasta 3 agentes IA en modo sugerencia",
      "Multi-sede, proyectos y mascotas",
    ],
    limits: [
      { label: "Usuarios", value: "10" },
      { label: "Sedes", value: "3" },
      { label: "WhatsApp", value: "3 números" },
      { label: "Agentes IA", value: "3" },
      { label: "Automatizaciones", value: "Hasta 10" },
      { label: "Calendarios públicos", value: "3" },
      { label: "Formularios", value: "5" },
      { label: "Secuencias", value: "Hasta 10" },
      { label: "Campañas", value: "Hasta 10" },
      { label: "Soporte", value: "Estándar" },
    ],
    ctaLabel: "Quiero Crecimiento",
  },
  {
    id: "elite",
    name: "Élite",
    kicker: "Alto volumen y analítica",
    description:
      "Más capacidad, IA ampliada, analítica y acompañamiento prioritario para operaciones de alto volumen o multi-sede.",
    idealFor:
      "Clínica consolidada o red de 2 a 5 sedes enfocada en conversión, seguimiento y decisiones con datos.",
    monthly: 2390000,
    annualMonthly: annualMonthly(2390000),
    setup: formatCop(2500000),
    setupValue: 2500000,
    highlights: [
      "Todo lo de Crecimiento",
      "Capacidad ampliada 2,5×",
      "Hasta 10 agentes IA",
      "Analítica y reportes avanzados",
      "Soporte prioritario y revisión trimestral",
      "Hasta 2 sesiones de capacitación",
    ],
    limits: [
      { label: "Usuarios", value: "25" },
      { label: "Sedes", value: "5" },
      { label: "WhatsApp", value: "5 números" },
      { label: "Agentes IA", value: "10" },
      { label: "Automatizaciones", value: "Hasta 25" },
      { label: "Calendarios públicos", value: "10" },
      { label: "Formularios", value: "15" },
      { label: "Secuencias", value: "Hasta 25" },
      { label: "Campañas", value: "Hasta 25" },
      { label: "Soporte", value: "Prioritario + revisión trimestral" },
    ],
    ctaLabel: "Hablar de Élite",
  },
  {
    id: "empresarial",
    name: "Empresarial",
    kicker: "Grupos, redes y necesidades especiales",
    description:
      "Usuarios, sedes, API, marca blanca, integraciones y SLA a medida para grupos y redes de clínicas.",
    idealFor:
      "Redes multi-clínica, franquicias o grupos con exigencias de marca, integración y continuidad.",
    monthly: null,
    annualMonthly: null,
    setup: "A cotización",
    setupValue: null,
    highlights: [
      "Todo lo de Élite",
      "Usuarios, sedes y números a medida",
      "Multi-clínica / instancia dedicada",
      "API, webhooks y marca blanca",
      "Gerente de cuenta y migración acompañada",
      "SLA y ventana de soporte acordados",
    ],
    limits: [
      { label: "Usuarios", value: "A medida" },
      { label: "Sedes", value: "A medida" },
      { label: "WhatsApp", value: "A medida" },
      { label: "Agentes IA", value: "A medida" },
      { label: "Automatizaciones", value: "A medida" },
      { label: "Calendarios públicos", value: "A medida" },
      { label: "Formularios", value: "A medida" },
      { label: "Secuencias", value: "A medida" },
      { label: "Campañas", value: "A medida" },
      { label: "Soporte", value: "SLA + gerente de cuenta" },
    ],
    ctaLabel: "Solicitar propuesta",
  },
];

export const ENTERPRISE_BASE_PRICE = 4900000;

export type ComparisonRow =
  | { kind: "group"; group: string }
  | { kind: "row"; label: string; values: [string, string, string, string] };

const group = (value: string): ComparisonRow => ({ kind: "group", group: value });
const row = (label: string, values: [string, string, string, string]): ComparisonRow => ({
  kind: "row",
  label,
  values,
});

export const PLAN_COMPARISON: ComparisonRow[] = [
  group("Operación"),
  row("CRM y pipeline comercial", ["Sí", "Sí", "Sí", "Sí"]),
  row("Bandeja omnicanal", ["Sí", "Sí", "Sí", "Sí"]),
  row("WhatsApp", ["1 número", "Hasta 3", "Hasta 5", "A medida"]),
  row("Email / SMTP", ["Sí", "Sí", "Sí", "Sí"]),
  row("Agenda, sedes y booking público", ["1 sede", "Hasta 3", "Hasta 5", "A medida"]),
  row("Formularios públicos", ["1", "Hasta 5", "Hasta 15", "A medida"]),
  row("Proyectos y tareas", ["No", "Sí", "Sí", "Sí"]),
  row("Mascotas", ["No", "Sí", "Sí", "Sí"]),
  group("Automatización, IA y datos"),
  row("Automatizaciones", ["Hasta 2", "Hasta 10", "Hasta 25", "A medida"]),
  row("Secuencias multicanal", ["No", "Hasta 10", "Hasta 25", "Sí"]),
  row("Campañas de reactivación", ["No", "Hasta 10", "Hasta 25", "Sí"]),
  row("Agentes IA y memoria", ["No", "Hasta 3 (sugerencia)", "Hasta 10", "A medida"]),
  row("Reportes y revenue", ["Básico", "Sí", "Avanzado", "A medida"]),
  group("Capacidad y acompañamiento"),
  row("Usuarios", ["3", "10", "25", "A medida"]),
  row("Sedes", ["1", "3", "5", "A medida"]),
  row("Números de WhatsApp", ["1", "3", "5", "A medida"]),
  row("Agentes IA", ["0", "3", "10", "A medida"]),
  row("Calendarios públicos", ["1", "3", "10", "A medida"]),
  row("Secuencias", ["0", "10", "25", "A medida"]),
  row("Campañas", ["0", "10", "25", "A medida"]),
  row("Soporte y acompañamiento", ["Estándar", "Estándar", "Prioritario + revisión", "SLA + gerente"]),
  group("Inversión"),
  row("Setup por implementación", ["$790.000", "$1.490.000", "$2.500.000", "A cotización"]),
  row("Precio mensual", ["$590.000", "$1.190.000", "$2.390.000", "Desde $4.900.000"]),
  row("Descuento anual", ["15%", "15%", "15%", "A convenir"]),
];

export type AddonGroup = {
  title: string;
  icon: IconName;
  items: Array<{ label: string; price?: string }>;
};

export const PLAN_ADDONS: AddonGroup[] = [
  {
    title: "Volumen adicional",
    icon: "layers",
    items: [
      { label: "Usuario adicional", price: "$49.000/mes" },
      { label: "Sede adicional", price: "$290.000/mes" },
      { label: "Número de WhatsApp adicional", price: "$190.000/mes" },
    ],
  },
  {
    title: "IA y automatización",
    icon: "sparkles",
    items: [
      { label: "Paquetes de automatizaciones o campañas" },
      { label: "Agentes IA adicionales" },
      { label: "Consumo de LLM por paquete o fair use" },
      { label: "Transcripciones y memoria extendida" },
    ],
  },
  {
    title: "Apps e integraciones",
    icon: "workflow",
    items: [
      { label: "ERPNext, Payments o Insights según alcance" },
      { label: "Google / Outlook Calendar", price: "Próxima fase" },
      { label: "Voz LiveKit / SIP", price: "Fase R4" },
      { label: "API, webhooks y marca blanca", price: "Empresarial" },
    ],
  },
  {
    title: "Servicios profesionales",
    icon: "target",
    items: [
      { label: "Implementación y migración", price: "Setup por plan" },
      { label: "Capacitación adicional", price: "$250.000/sesión" },
      { label: "Revisión trimestral", price: "Incluida en Élite" },
      { label: "Desarrollo a medida", price: "Cotización por alcance" },
    ],
  },
];

export const PLAN_PROGRAM = [
  {
    index: "01",
    title: "Diagnóstico y alcance",
    text: "Revisamos sedes, servicios, equipo y credenciales. Definimos plan y add-ons.",
    timing: "Día 0 · 60–90 min",
  },
  {
    index: "02",
    title: "Configuración base",
    text: "CRM, agenda, booking, WhatsApp/Email, usuarios y permisos. Pruebas de roles.",
    timing: "Semana 1",
  },
  {
    index: "03",
    title: "Migración y automatización",
    text: "Importamos datos y activamos secuencias, campañas, automatizaciones y agentes IA si aplican.",
    timing: "Semana 2",
  },
  {
    index: "04",
    title: "Capacitación y piloto",
    text: "Sesiones por rol, pruebas reales controladas y ajuste de mensajes y flujos.",
    timing: "Semana 3",
  },
  {
    index: "05",
    title: "Go-live y seguimiento",
    text: "Activación, revisión 30/60/90 y plan de mejora con indicadores.",
    timing: "Semana 4",
  },
];

export type DesignPackageId = "identidad-esencial" | "sistema-marca" | "estudio-mensual";

export type DesignPackage = {
  id: DesignPackageId;
  name: string;
  kicker: string;
  description: string;
  idealFor: string;
  priceLabel: string;
  priceNote: string;
  icon: IconName;
  deliverables: string[];
  featured?: boolean;
};

export const DESIGN_PACKAGES: DesignPackage[] = [
  {
    id: "identidad-esencial",
    name: "Identidad esencial",
    kicker: "Para empezar con una marca clara",
    description:
      "Una base visual coherente para lanzar o refrescar tu negocio sin construir una identidad improvisada.",
    idealFor:
      "Negocios que están empezando o necesitan ordenar su identidad para lanzarse al mercado.",
    priceLabel: "Proyecto puntual",
    priceNote: "Alcance y cotización según necesidades.",
    icon: "brand",
    deliverables: [
      "Diagnóstico de marca y definición de posicionamiento",
      "Dirección de logo o imagotipo",
      "Paleta de color y selección tipográfica",
      "Aplicaciones básicas: tarjetas, firma y redes",
      "Guía breve de uso de marca",
    ],
  },
  {
    id: "sistema-marca",
    name: "Sistema de marca",
    kicker: "Para marcas que quieren consistencia",
    description:
      "Una identidad completa y aplicable en todos los puntos de contacto, con reglas claras para que la marca no se diluya.",
    idealFor:
      "Marcas que ya existen o quieren renovarse y necesitan consistencia en web, redes, documentos y espacios.",
    priceLabel: "Proyecto integral",
    priceNote: "Alcance y cotización según necesidades.",
    icon: "layers",
    featured: true,
    deliverables: [
      "Identidad visual completa y sistema de marca",
      "Manual de marca: uso, tono y aplicaciones",
      "Plantillas para redes, presentaciones y documentos",
      "Dirección de arte para campañas",
      "Kit de lanzamiento y aplicaciones clave",
    ],
  },
  {
    id: "estudio-mensual",
    name: "Estudio mensual",
    kicker: "Diseño continuo, sin equipo interno",
    description:
      "Un equipo de diseño on-demand para mantener tu marca activa, coherente y produciendo piezas cada mes.",
    idealFor:
      "Negocios que necesitan diseño continuo para redes, campañas y web sin contratar un equipo completo.",
    priceLabel: "Retainer mensual",
    priceNote: "Según volumen de piezas y prioridades mensuales.",
    icon: "loop",
    deliverables: [
      "Bolsa mensual de piezas de diseño gráfico",
      "Piezas para redes sociales y campañas",
      "Landing pages y recursos web",
      "Presentaciones, PDFs y documentos",
      "Reunión mensual de prioridades y seguimiento",
    ],
  },
];

export const DESIGN_NEEDS: Array<{ label: string; packageId: DesignPackageId }> = [
  { label: "Estoy empezando mi marca", packageId: "identidad-esencial" },
  { label: "Quiero renovar mi marca", packageId: "sistema-marca" },
  { label: "Necesito diseño cada mes", packageId: "estudio-mensual" },
];

export const DESIGN_SERVICES: Array<{
  title: string;
  description: string;
  icon: IconName;
}> = [
  {
    title: "Branding e identidad",
    description:
      "Posicionamiento, nombre, logo, sistema visual y manual para que tu marca se reconozca y se recuerde.",
    icon: "brand",
  },
  {
    title: "Diseño gráfico y piezas",
    description:
      "Piezas para redes, pauta, impresos, vitrinas y campañas con una dirección visual consistente.",
    icon: "layers",
  },
  {
    title: "Contenido y plantillas",
    description:
      "Plantillas editables y guías prácticas para que tu equipo publique rápido sin romper la marca.",
    icon: "loop",
  },
  {
    title: "Landing pages y diseño web",
    description:
      "Páginas orientadas a conversión, conectadas a formularios y agenda, con diseño propio y claro.",
    icon: "target",
  },
  {
    title: "Presentaciones y documentos",
    description:
      "Propuestas, perfiles corporativos y documentos comerciales que comunican valor con claridad.",
    icon: "workflow",
  },
  {
    title: "Dirección de arte y campañas",
    description:
      "Concepto visual y guía creativa para lanzamientos, temporadas y campañas de captación o reactivación.",
    icon: "sparkles",
  },
];

export const DESIGN_PROCESS = [
  {
    index: "01",
    title: "Diagnóstico de marca",
    text: "Entendemos tu negocio, tu público y lo que hace diferente tu propuesta.",
  },
  {
    index: "02",
    title: "Concepto y dirección",
    text: "Definimos territorio visual, tono y primeras rutas creativas.",
  },
  {
    index: "03",
    title: "Sistema y aplicaciones",
    text: "Diseñamos la identidad y sus piezas clave para que funcionen en el mundo real.",
  },
  {
    index: "04",
    title: "Entrega y acompañamiento",
    text: "Entregamos archivos, guías y plantillas; si necesitas, damos continuidad con el estudio mensual.",
  },
];
