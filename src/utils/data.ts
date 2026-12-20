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
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21M12 4.5v-3M12 19.5v3M4.5 12H3m18 0h-1.5" /></svg>`,
  },
  {
    value: "100%",
    label: "En la nube, acceso 24/7 desde el navegador",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15a4.5 4.5 0 004.5 4.5H18a3.75 3.75 0 001.332-7.257 3 3 0 00-3.758-3.848 5.25 5.25 0 00-10.233 2.33A4.502 4.502 0 002.25 15z" /></svg>`,
  },
  {
    value: "3",
    label: "Monedas: bolívares, USD y EUR a tasa BCV",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
  },
  {
    value: "0",
    label: "Instalaciones, servidores o licencias por PC",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" /></svg>`,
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
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6a7.5 7.5 0 107.5 7.5h-7.5V6z" /><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0013.5 3v7.5z" /></svg>`,
  },
  {
    title: "Declara en minutos, no en días",
    text: "Forma 30 determinada, TXT de retenciones de IVA, XML + Planilla ARC del ISLR y planillas en PDF: los formatos oficiales del SENIAT listos para cargar al portal.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>`,
  },
  {
    title: "Nómina calculada según la ley",
    text: "IVSS, paro forzoso, FAOV, INCES, LOPCYMAT y LPPSS con sus topes legales, la garantía de prestaciones según la LOTTT art. 142, vacaciones, bono de fin de año, utilidades, retención de ISLR a empleados (Decreto 1.808) y liquidaciones, con asientos contables automáticos.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M10.125 2.25h-4.5c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c-.504 0-1.125-.504-1.125-1.125v-9M10.125 2.25h.375a9 9 0 019 9v.375M10.125 2.25A3.375 3.375 0 0113.5 5.625v1.5c0 1.06.86 1.922 1.922 1.922h1.5A3.375 3.375 0 0120.298 10.5" /><path stroke-linecap="round" stroke-linejoin="round" d="M12 15v3m6-3v3m-3-5.25v9.75" /></svg>`,
  },
  {
    title: "Todos tus clientes en una cuenta",
    text: "Empresas y usuarios ilimitados sin recargos: mientras otros cobran por cada RIF, tu cartera completa trabaja con la misma mensualidad.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125 1.125 1.125 1.125V21" /></svg>`,
  },
  {
    title: "Tasa BCV automática todo el día",
    text: "La tasa oficial se sincroniza y se aplica en facturas, asientos, nómina y libros, con historial documentado en PDF. Nunca más la buscas en el portal del BCV.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>`,
  },
  {
    title: "Tu información siempre segura",
    text: "Respaldos automáticos diarios, conexión SSL y bitácora de auditoría: si la PC se daña, entras desde cualquier navegador y sigues donde quedaste.",
    icon: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" /></svg>`,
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
  sitio: {
    title: "Sitio",
    items: [
      { itemText: "Inicio", itemLink: "/" },
      { itemText: "Módulos", itemLink: "/modulos/" },
      { itemText: "Precios", itemLink: "/precios/" },
      { itemText: "Videos y demo", itemLink: "/videos/" },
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
