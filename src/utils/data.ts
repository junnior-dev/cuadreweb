// ==========================================================================
// CONTENIDO DEL SITIO — CUADRE
// Todos los textos, módulos, FAQ y datos usados por las páginas.
// El contenido profundo de cada página de módulo vive en modules-content.ts
// ==========================================================================

import { pageUrl } from "./site";
import { modulePages, ICONS, type ModulePageData } from "./modules-content";

// Re-exportado para que las páginas lo importen desde aquí
export { modulePages };

// --------------------------------------------------------------------------
// ESTADÍSTICAS (sección "ByNumber" del home) — con icono por estadística
// --------------------------------------------------------------------------
export const stats = [
  {
    value: "20+",
    label: "Herramientas contables y tributarias",
    icon: "lucide:badge-check",
  },
  {
    value: "100%",
    label: "En la nube, acceso 24/7 desde el navegador",
    icon: "lucide:cloud",
  },
  {
    value: "3",
    label: "Monedas: bolívares, USD y EUR a tasa BCV",
    icon: "lucide:circle-dollar-sign",
  },
  {
    value: "0",
    label: "Instalaciones, servidores o licencias por PC",
    icon: "lucide:laptop-minimal",
  },
];

// --------------------------------------------------------------------------
// MÓDULOS PRINCIPALES (6 tarjetas destacadas del home; el hub /modulos/
// muestra las 14 páginas completas)
// --------------------------------------------------------------------------
export const modules = [
  {
    slug: "contabilidad-general",
    title: "Contabilidad General",
    description:
      "Plan de cuentas VEN-NIF PYME generado automáticamente, asientos con partida doble validada, períodos contables y ajuste por inflación NIC 29.",
    icon: ICONS.contabilidad,
  },
  {
    slug: "facturacion-pagos",
    title: "Facturación y Pagos",
    description:
      "Carga Rápida Modo Despacho, validación de RIF ante el SENIAT, facturas en Bs., USD y EUR con tasa BCV automática, IGTF 3% y control de cobranzas.",
    icon: ICONS.facturacion,
  },
  {
    slug: "tributario-seniat",
    title: "Tributación SENIAT",
    description:
      "Declaración de IVA Forma 30, IGTF 3%, retenciones de IVA en TXT de 13 columnas, retenciones de ISLR en XML + Planilla ARC e impuestos municipales.",
    icon: ICONS.tributario,
  },
  {
    slug: "nomina",
    title: "Nómina Venezuela",
    description:
      "Nómina mensual o quincenal calculada según LOTTT, IVSS, FAOV, INCES, LOPCYMAT y Decreto 1.808, con prestaciones sociales, liquidaciones y TXT bancario.",
    icon: ICONS.nomina,
  },
  {
    slug: "libros-reportes",
    title: "Libros y Reportes",
    description:
      "Libro Diario, Mayor Analítico, Balance de Comprobación, libros fiscales de Compras y Ventas, estados financieros completos y reportes de auditoría en PDF.",
    icon: ICONS.libros,
  },
  {
    slug: "nube-seguridad",
    title: "Nube y Seguridad",
    description:
      "Empresas y usuarios ilimitados dentro de tu cuenta, respaldos diarios automáticos, conexión SSL, historial de auditoría y acceso desde PC, laptop o teléfono.",
    icon: ICONS.nube,
  },
];

// Íconos de las 6 tarjetas del home en formato exportable para el hub
export const moduleIcons: Record<string, string> = Object.fromEntries(
  (Object.keys(modulePages) as (keyof typeof modulePages)[]).map((slug) => [
    slug,
    modulePages[slug].icon,
  ]),
);

export function getModulePage(slug: string): ModulePageData | undefined {
  return modulePages[slug];
}

export const modulePageList = Object.entries(modulePages).map(([slug, page]) => ({
  slug,
  ...page,
}));

// --------------------------------------------------------------------------
// BENEFICIOS (sección gancho: lo que Cuadre resuelve al contador)
// --------------------------------------------------------------------------
export const benefits = [
  {
    title: "Deja de pelear con Excel",
    text: "Contabilidad, facturación, nómina y declaraciones viven en un solo sistema con una sola base de datos. Lo que registras una vez, cuadra en todo el sistema.",
    icon: "lucide:chart-pie",
  },
  {
    title: "Declara en minutos, no en días",
    text: "Forma 30 determinada, TXT de retenciones de IVA, XML + Planilla ARC del ISLR y planillas en PDF: los formatos oficiales del SENIAT listos para cargar al portal.",
    icon: "lucide:calendar-check",
  },
  {
    title: "Nómina calculada según la ley",
    text: "IVSS, paro forzoso, FAOV, INCES, LOPCYMAT y LPPSS con sus topes legales, la garantía de prestaciones según la LOTTT art. 142, vacaciones, bono de fin de año, utilidades, retención de ISLR a empleados (Decreto 1.808) y liquidaciones, con asientos contables automáticos.",
    icon: "lucide:wallet-cards",
  },
  {
    title: "Todos tus clientes en una cuenta",
    text: "Empresas y usuarios ilimitados sin recargos: mientras otros cobran por cada RIF, tu cartera completa trabaja con la misma mensualidad.",
    icon: "lucide:building-2",
  },
  {
    title: "Tasa BCV automática todo el día",
    text: "La tasa oficial se sincroniza y se aplica en facturas, asientos, nómina y libros, con historial documentado en PDF. Nunca más la buscas en el portal del BCV.",
    icon: "lucide:circle-dollar-sign",
  },
  {
    title: "Tu información siempre segura",
    text: "Respaldos automáticos diarios, conexión SSL y bitácora de auditoría: si la PC se daña, entras desde cualquier navegador y sigues donde quedaste.",
    icon: "lucide:shield-check",
  },
];

// --------------------------------------------------------------------------
// POR QUÉ CUADRE (sección Features del home)
// --------------------------------------------------------------------------
export const featureList = [
  "Cero instalaciones: funciona desde cualquier navegador, PC, laptop o teléfono.",
  "Tasa BCV automática en facturas, asientos y libros fiscales.",
  "Reversos de asientos en 1 clic con contra-asiento vinculado.",
  "Importación masiva desde Excel/CSV con auditoría previa (Dry-Run).",
  "Bitácora de auditoría de todas las acciones del equipo.",
  "Exportación a PDF de libros, declaraciones y comprobantes.",
  "Actualizaciones fiscales SENIAT incluidas en la nube.",
  "Respaldos automáticos diarios de la base de datos.",
];

// --------------------------------------------------------------------------
// CÓMO FUNCIONA (3 pasos)
// --------------------------------------------------------------------------
export const steps = [
  {
    title: "1. Explora el demo en vivo",
    text: "Entra al entorno de demostración y prueba los módulos con datos de prueba: carga facturas, asientos, nómina y reportes. Sin registro ni instalación.",
  },
  {
    title: "2. Activa tu cuenta definitiva",
    text: "Escríbenos por WhatsApp y el mismo día de validado el pago abrimos tu espacio en producción con tu empresa configurada y lista para operar con datos reales.",
  },
  {
    title: "3. Capacitación inicial y a operar",
    text: "Agendamos la sesión de inducción para tu equipo, configuramos tus parámetros fiscales y quedas operando desde el navegador, desde cualquier lugar.",
  },
];

// --------------------------------------------------------------------------
// CUMPLIMIENTO (marquee tipo "Brands" con textos de normativa)
// --------------------------------------------------------------------------
export const complianceBadges = [
  "SENIAT",
  "VEN-NIF PYME",
  "Forma 30 · IVA",
  "IGTF 3%",
  "Decreto 1.808 · ISLR",
  "LOTTT",
  "IVSS",
  "FAOV · BANAVIH",
  "INCES",
  "LOPCYMAT",
  "NIC 21 · NIC 29",
  "Tasa BCV",
];

// --------------------------------------------------------------------------
// PRECIOS (según la propuesta comercial del sistema)
// --------------------------------------------------------------------------
export const pricing = {
  activation: "$150",
  activationFull: "$225",
  monthly: "$75",
  annual: "$750",
  included: [
    "Empresas y usuarios ilimitados",
    "Hosting en la nube 24/7 con SSL",
    "Respaldos diarios automáticos (PostgreSQL)",
    "Actualizaciones normativas SENIAT incluidas",
    "Soporte técnico y capacitación inicial",
  ],
  payments:
    "Pagos únicamente en bolívares a la tasa oficial BCV del día, vía Pago Móvil o transferencia bancaria nacional.",
};

// --------------------------------------------------------------------------
// PREGUNTAS FRECUENTES
// --------------------------------------------------------------------------
export const faqs = [
  {
    q: "¿Qué es Cuadre?",
    a: "Cuadre es un sistema contable y tributario 100% web diseñado para Venezuela: automatiza la contabilidad bajo normas VEN-NIF PYME, las declaraciones ante el SENIAT, la nómina según la legislación laboral vigente y los libros y reportes, desde cualquier navegador y sin instalar nada.",
  },
  {
    q: "¿Necesito instalar un programa o comprar un servidor?",
    a: "No. Cuadre funciona en la nube desde PC, laptop o teléfono. No requiere servidores físicos, licencias de Windows Server, escritorio remoto ni instalaciones por equipo, y las actualizaciones se aplican automáticamente.",
  },
  {
    q: "¿Puedo llevar varias empresas de clientes con una sola cuenta?",
    a: "Sí. Dentro de tu cuenta manejas empresas y usuarios ilimitados sin recargos: a diferencia de otros sistemas que cobran por cada RIF o usuario adicional, en Cuadre tu equipo contable trabaja todas tus empresas con la misma mensualidad.",
  },
  {
    q: "¿Cuadre cumple con los formatos del SENIAT?",
    a: "Sí. Genera la declaración de IVA en Forma 30, el IGTF del 3%, las retenciones de IVA en el TXT de 13 columnas, las retenciones de ISLR en XML + Planilla ARC según el Decreto 1.808, los impuestos municipales y los Libros de Compras y Ventas en bolívares a tasa BCV.",
  },
  {
    q: "¿Calcula la nómina según las leyes venezolanas?",
    a: "Sí. El módulo de nómina aplica IVSS, paro forzoso, FAOV, INCES, LOPCYMAT y LPPSS con sus topes legales, la garantía de prestaciones según la LOTTT art. 142, vacaciones, bono de fin de año, utilidades, retención de ISLR a empleados (Decreto 1.808) y liquidaciones, con asientos contables automáticos.",
  },
  {
    q: "¿Cómo se maneja la tasa de cambio del BCV?",
    a: "El sistema sincroniza la tasa oficial del Banco Central de Venezuela y la aplica automáticamente en facturas, asientos, retenciones y libros. Además puedes registrar tasas manuales y llevar el historial documentado con soporte en PDF.",
  },
  {
    q: "¿Puedo importar mis datos desde Excel?",
    a: "Sí. Los asientos contables y la planilla de empleados se importan desde plantillas Excel/CSV con previsualización (Dry-Run): revisas los datos antes de confirmar y el sistema valida la partida doble estricta.",
  },
  {
    q: "¿Qué pasa si se daña la computadora de mi oficina?",
    a: "Nada grave: tu información está en la nube con respaldos automáticos diarios de la base de datos. Entras desde cualquier otro navegador y sigues trabajando con tus registros intactos.",
  },
  {
    q: "¿Puedo probar el sistema antes de pagar?",
    a: "Sí. Tenemos un entorno de demostración en vivo donde puedes explorar los módulos, cargar facturas de prueba y revisar los reportes. Al ser un ambiente de evaluación, los datos que ingreses son solo para pruebas.",
  },
  {
    q: "¿Cuánto cuesta Cuadre?",
    a: "El Plan Nube Cuadre incluye empresas y usuarios ilimitados. Pago mensual: activación con parametrización y capacitación por $150 más el primer mes de $75 (total día 1: $225), y $75/mes a partir del mes 2. Pago anual: $750 al año en un solo pago; en vez de pagar la activación más $75 cada mes, te ahorras 2 meses. Se factura en bolívares a la tasa oficial BCV del día.",
  },
  {
    q: "¿Cómo se paga en Venezuela?",
    a: "El pago se realiza únicamente en bolívares a la tasa oficial BCV del día, vía Pago Móvil o transferencia bancaria nacional. Al validar el pago se apertura tu espacio en producción el mismo día.",
  },
  {
    q: "¿Cómo empiezo?",
    a: "Pruébalo en el demo en vivo y, cuando quieras activar tu cuenta definitiva, escríbenos por WhatsApp: el mismo día dejamos todo listo y agendamos la capacitación inicial para tu equipo.",
  },
  {
    q: "¿Cuál es el mejor sistema contable para contadores en Venezuela?",
    a: "El mejor sistema es el que cierra tu mes completo: contabilidad VEN-NIF, libros y retenciones del SENIAT, nómina LOTTT, tasa BCV automática y ajuste por inflación, con empresas ilimitadas si llevas cartera. Cuadre fue construido exactamente para ese flujo del despacho venezolano; pruébalo en el demo y compáralo.",
  },
  {
    q: "¿Qué sistema puedo usar para llevar la contabilidad de mi negocio?",
    a: "Para un negocio con ventas en divisas y obligaciones del SENIAT, un sistema contable en la nube con multimoneda, IGTF y libros fiscales es la opción más práctica frente a Excel o sistemas locales atados a una sola computadora.",
  },
  {
    q: "¿Puedo llevar la contabilidad de condominios, clínicas o comercios en Cuadre?",
    a: "Sí. Cada empresa tiene su propio plan de cuentas, libros, retenciones y nómina, y puedes administrar múltiples sectores (despachos, comercios, clínicas, constructoras, restaurantes o condominios) desde una sola cuenta.",
  },
  {
    q: "¿Cuadre sustituye a Excel o a sistemas de escritorio como Saint o Gálac?",
    a: "En contabilidad VEN-NIF, declaraciones SENIAT, retenciones, tasa BCV, ajuste NIC 29 y nómina LOTTT, sí, con la ventaja de trabajar en la nube sin pagar licencias por cada RIF o computadora.",
  },
];

// --------------------------------------------------------------------------
// VIDEOS DE TIKTOK
// --------------------------------------------------------------------------
// CÓMO AGREGAR TUS VIDEOS:
// 1) Abre tu perfil de TikTok y copia el enlace del video (Compartir → Copiar enlace).
//    Ejemplo: https://www.tiktok.com/@cuadrecontable/video/1234567890123456789
// 2) Pega ese enlace en "url" y escribe el título en "caption".
// 3) La tarjeta muestra la portada REAL del video: al compilar el sitio, el
//    servidor descarga la miniatura y la incrusta en el HTML (el navegador no
//    pide nada a TikTok, porque su API oEmbed bloquea CORS y por eso antes se
//    veían azules). Opcional: fija una miniatura manual con el campo
//    "thumbnail" (URL de imagen). Si una miniatura no se consigue, la tarjeta
//    muestra su fondo de marca; al tocar la tarjeta, el video se reproduce
//    ahí mismo, sin modal.
export const tiktokVideos: { url: string; caption: string; thumbnail?: string }[] = [
  {
    url: "https://www.tiktok.com/@cuadrecontable/video/7719160754099850548",
    caption: "Declaración jurada de ISLR anual en Cuadre",
  },
  {
    url: "https://www.tiktok.com/@cuadrecontable/video/7720458491403488518",
    caption: "Módulo de nómina: corridas, recibos y TXT bancario",
  },
  {
    url: "https://www.tiktok.com/@cuadrecontable/video/7719355211730439445",
    caption: "Funciones del sistema contable Cuadre para Venezuela",
  },
];

// --------------------------------------------------------------------------
// NAVEGACIÓN — cada ítem lleva icono y descripción para el menú lateral.
// Los SVG viven en icons.ts (NAV_ICONS) para mantener la coherencia visual.
// --------------------------------------------------------------------------
export const navItems = [
  { href: "/", text: "Inicio", desc: "Resumen del sistema y cómo te ayuda", icon: "home" },
  { href: "/modulos/", text: "Módulos", desc: "Contabilidad, SENIAT, nómina y nube", icon: "grid" },
  { href: "/precios/", text: "Precios", desc: "Plan Nube: activación y mensualidad", icon: "tag" },
  { href: "/videos/", text: "Videos", desc: "Tutoriales y demo en vivo", icon: "play" },
  { href: "/blog/", text: "Blog", desc: "Guías para contadores en Venezuela", icon: "book" },
  { href: "/faq/", text: "Preguntas", desc: "Respuestas a las dudas frecuentes", icon: "chat" },
  { href: "/contacto/", text: "Contacto", desc: "WhatsApp y atención directa", icon: "mail" },
] as const;

// Títulos cortos para menús y footer
export const moduleShortTitles: Record<string, string> = {
  "contabilidad-general": "Contabilidad General",
  "facturacion-pagos": "Facturación y Pagos",
  "tributario-seniat": "Tributación SENIAT",
  "declaracion-iva": "Declaración de IVA (Forma 30)",
  retenciones: "Retenciones de IVA e ISLR",
  "declaracion-islr": "Declaración de ISLR",
  igtf: "Declaración de IGTF 3%",
  "impuestos-municipales": "Impuestos Municipales (ISAE)",
  nomina: "Nómina Venezuela",
  "libros-reportes": "Libros Contables y Fiscales",
  "estados-financieros": "Estados Financieros",
  "tasas-bcv-multimoneda": "Tasas BCV y Multimoneda",
  "ajuste-inflacion": "Ajuste por Inflación NIC 29",
  "nube-seguridad": "Nube y Seguridad",
};

export const footerColumns = {
  modulos: {
    title: "Módulos",
    items: Object.entries(modulePages).map(([slug, m]) => ({
      itemText: moduleShortTitles[slug] ?? m.h1,
      itemLink: `/modulos/${slug}/`,
    })),
  },
  sectores: {
    title: "Sectores",
    items: [
      { itemText: "Sectores en Venezuela", itemLink: "/para/" },
      { itemText: "Para Despachos Contables", itemLink: "/para/despachos-contables/" },
      { itemText: "Para Comercios y Farmacias", itemLink: "/para/comercios-farmacias/" },
      { itemText: "Para Clínicas", itemLink: "/para/clinicas/" },
      { itemText: "Para Constructoras", itemLink: "/para/constructoras/" },
      { itemText: "Para Restaurantes", itemLink: "/para/restaurantes/" },
      { itemText: "Profesionales Independientes", itemLink: "/para/profesionales-independientes/" },
      { itemText: "Para Condominios", itemLink: "/para/condominios/" },
    ],
  },
  sitio: {
    title: "Sitio",
    items: [
      { itemText: "Inicio", itemLink: "/" },
      { itemText: "Módulos", itemLink: "/modulos/" },
      { itemText: "Comparativa de sistemas", itemLink: "/comparativa/" },
      { itemText: "Calculadora LOTTT", itemLink: "/calculadoras/prestaciones-sociales/" },
      { itemText: "Precios", itemLink: "/precios/" },
      { itemText: "Videos y demo", itemLink: "/videos/" },
      { itemText: "Blog para contadores", itemLink: "/blog/" },
      { itemText: "Preguntas frecuentes", itemLink: "/faq/" },
      { itemText: "Contacto", itemLink: "/contacto/" },
    ],
  },
  legal: {
    title: "Legal",
    items: [
      { itemText: "Términos y condiciones", itemLink: "/terminos/" },
      { itemText: "Política de privacidad", itemLink: "/privacidad/" },
    ],
  },
};
