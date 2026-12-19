// ==========================================================================
// CONTENIDO PROFUNDO DE LAS PÁGINAS DE MÓDULOS — CUADRE
// Una página SEO por cada módulo del sistema, con contenido persuasivo,
// dolores del contador ("problems"), características y FAQ por módulo.
// Fuente: módulos reales del sistema (routes/web.php, páginas React).
// ==========================================================================

export type ModuleGroup =
  | "Contabilidad y operación"
  | "Tributación SENIAT"
  | "Nómina"
  | "Reportes y nube";

export interface ModulePageData {
  path: string;
  group: ModuleGroup;
  title: string;
  h1: string;
  description: string;
  icon: string;
  image?: string;
  imageAlt?: string;
  intro: string[];
  problems: { pain: string; solution: string }[];
  features: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  imageLabel: string;
  closing: string;
}

const svgWrap = (path: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="${path}" /></svg>`;

export const ICONS = {
  contabilidad: svgWrap(
    "M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z"
  ),
  facturacion: svgWrap(
    "M2.25 8.25h19.5M2.25 12h19.5m-19.5 3.75h19.5M3 5.25h18A1.5 1.5 0 0122.5 6.75v10.5a1.5 1.5 0 01-1.5 1.5H3a1.5 1.5 0 01-1.5-1.5V6.75A1.5 1.5 0 013 5.25z"
  ),
  tributario: svgWrap(
    "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
  ),
  nomina: svgWrap(
    "M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z"
  ),
  libros: svgWrap(
    "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
  ),
  nube: svgWrap(
    "M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
  ),
  documento: svgWrap(
    "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
  ),
  descarga: svgWrap(
    "M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
  ),
  calculadora: svgWrap(
    "M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25v-.008zm2.25-6.75h.008v.008H10.5v-.008zm0 2.25h.008v.008H10.5v-.008zm0 2.25h.008v.008H10.5v-.008zm0 2.25h.008v.008H10.5v-.008zm2.25-6.75h.008v.008H12.75v-.008zm0 2.25h.008v.008H12.75v-.008zm0 2.25h.008v.008H12.75v-.008zm0 2.25h.008v.008H12.75v-.008zm2.25-6.75h.008v.008H15v-.008zm0 2.25h.008v.008H15v-.008zm0 2.25h.008v.008H15v-.008zm0 2.25h.008v.008H15v-.008zM12.75 18v-2.25h4.5V18h-4.5zM6.75 3h10.5A2.25 2.25 0 0119.5 5.25v13.5A2.25 2.25 0 0117.25 21H6.75A2.25 2.25 0 014.5 18.75V5.25A2.25 2.25 0 016.75 3z"
  ),
  banco: svgWrap(
    "M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
  ),
  municipio: svgWrap(
    "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.75m-.75 3h.75m-.75 3h.75"
  ),
  inflacion: svgWrap(
    "M2.25 18L9 9.75l3.75 3.75L21.75 5.25M21.75 5.25H15M21.75 5.25v6.75"
  ),
  cambio: svgWrap(
    "M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
  ),
  estados: svgWrap(
    "M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605"
  ),
};

export const modulePages: Record<string, ModulePageData> = {
  // ========================================================================
  // CONTABILIDAD Y OPERACIÓN
  // ========================================================================
  "contabilidad-general": {
    path: "/modulos/contabilidad-general",
    group: "Contabilidad y operación",
    title: "Contabilidad General VEN-NIF en la Nube | Módulos de Cuadre",
    h1: "Contabilidad General bajo normas VEN-NIF PYME",
    description:
      "Plan de cuentas VEN-NIF PYME automático, asientos con partida doble validada, períodos con cierre e importación masiva desde Excel. Contabilidad en la nube para Venezuela.",
    icon: ICONS.contabilidad,
    intro: [
      "La base de todo despacho contable es un libro mayor confiable. El módulo de Contabilidad General de Cuadre arranca con un plan de cuentas VEN-NIF PYME de más de 90 cuentas que se genera automáticamente al crear cada empresa, con validación de RIF ante el SENIAT y estructura pensada para el catálogo venezolano.",
      "Cada asiento se registra en borrador, se valida contra la partida doble en el momento de publicarlo y queda con trazabilidad completa: quién lo creó, cuándo se publicó y con qué motivo se reversó si hubo un error. Los asientos publicados son inmutables: las correcciones se hacen con contra-asientos vinculados, tal como exige una contabilidad ordenada.",
      "Los períodos contables se abren, se cierran y generan su asiento de cierre con un clic, y la importación masiva desde Excel te permite transcribir lotes completos de asientos de tus clientes en minutos, no en horas.",
    ],
    problems: [
      {
        pain: "Llevas la contabilidad de tus clientes en archivos de Excel que nadie más puede abrir",
        solution:
          "Con Cuadre toda la contabilidad vive en la nube, en una base de datos real con auditoría por usuario. Tu equipo trabaja sobre la misma información al mismo tiempo y tú decides quién entra a cada empresa.",
      },
      {
        pain: "Los asientos desbalanceados se descubren hasta el cierre del mes",
        solution:
          "La partida doble se valida en el momento de publicar: ningún asiento desbalanceado entra al libro mayor. Los errores se reversan con contra-asiento vinculado y motivo registrado, nunca borrando registros.",
      },
      {
        pain: "Transcribir asientos de cada cliente te consume días completos",
        solution:
          "La importación desde Excel/CSV con previsualización (Dry-Run) valida las plantillas antes de confirmar: subes el lote completo, revisas los errores señalados y confirmas. Lo que tomaba un día, toma minutos.",
      },
    ],
    features: [
      {
        title: "Plan de cuentas VEN-NIF PYME automático",
        text: "Al crear una empresa se genera un catálogo completo según la normativa venezolana, editable para adaptarlo a cada cliente.",
      },
      {
        title: "Asientos con partida doble validada",
        text: "Ningún asiento desbalanceado se publica. Flujo borrador → publicar → reversar con motivo, todo con historial de auditoría.",
      },
      {
        title: "Importación masiva desde Excel / CSV",
        text: "Sube lotes completos de asientos con plantilla oficial, previsualización (Dry-Run) y validación estricta antes de confirmar.",
      },
      {
        title: "Períodos y ejercicios fiscales",
        text: "Generación de ejercicios completos, cierre de período con asiento de cierre automático y bloqueo de períodos ya declarados.",
      },
      {
        title: "Comprobantes en PDF",
        text: "Cada asiento emite su comprobante contable en PDF con las líneas del mayor, listo para imprimir o archivar digitalmente.",
      },
      {
        title: "Reversos controlados en 1 clic",
        text: "Corrige un error con un contra-asiento vinculado y su motivo: el historial queda limpio y auditable, sin borrar nada.",
      },
      {
        title: "Tasa BCV al registrar",
        text: "El sistema trae la tasa oficial vigente al momento de crear el asiento, sin buscarla en el portal del BCV.",
      },
    ],
    faqs: [
      {
        q: "¿El plan de cuentas se puede modificar para cada cliente?",
        a: "Sí. El plan VEN-NIF PYME se genera automáticamente al crear la empresa y después puedes agregar cuentas, editarlas, activarlas o desactivarlas según la naturaleza de cada negocio. Cada empresa tiene su propio catálogo.",
      },
      {
        q: "¿Qué pasa si un asiento quedó mal publicado?",
        a: "No se borra: se reversa con un clic. El sistema genera el contra-asiento vinculado con el motivo que indiques, así el libro mayor conserva el historial completo, como corresponde para una revisión o auditoría.",
      },
      {
        q: "¿Puedo cargar los asientos del año anterior de mis clientes?",
        a: "Sí. Con la importación desde Excel puedes cargar los saldos iniciales y los asientos históricos por lotes, con previsualización antes de confirmar. La plantilla oficial te indica el formato exacto de cada columna.",
      },
    ],
    imageLabel: "Captura del módulo de asientos contables",
    closing:
      "Si llevas varios clientes, la combinación de multiempresa ilimitada + importación desde Excel convierte la transcripción manual de horas en un proceso de minutos. Pide el demo y cárgalo con tus propios asientos.",
  },

  "facturacion-pagos": {
    path: "/modulos/facturacion-pagos",
    group: "Contabilidad y operación",
    title: "Facturación y Pagos con Tasa BCV Automática | Módulos de Cuadre",
    h1: "Facturación y pagos con tasa BCV automática",
    description:
      "Factura en Bs., USD y EUR con tasa BCV automática, Carga Rápida Modo Despacho, validación de RIF SENIAT, IGTF 3% y control de cobranzas para tu despacho.",
    icon: ICONS.facturacion,
    intro: [
      "La operación diaria de un despacho contable se gana en la carga de documentos. Cuadre incluye la Carga Rápida de Facturas (Modo Despacho): una transcripción tipo hoja de cálculo donde registras factura tras factura sin salir de la pantalla, con búsqueda de contactos, creación rápida de clientes y lotes de carga con confirmación posterior.",
      "Cada documento se calcula en bolívares a la tasa oficial del BCV con conversión automática desde USD o EUR, ajuste manual de IVA por redondeo fiscal y validación del RIF. Las facturas se emiten, se anulan de forma controlada y generan su PDF con el formato que tu cliente espera recibir.",
      "Los pagos se registran contra la factura, generan su comprobante en PDF y alimentan la conciliación bancaria y la antigüedad de saldos por cliente o proveedor, para que la cobranza deje de ser un misterio.",
    ],
    problems: [
      {
        pain: "Cargas las facturas de tus clientes una por una y pierdes la mañana",
        solution:
          "La Carga Rápida Modo Despacho es una grilla continua: registras docenas de facturas seguidas, agrupas por lote y confirmas cuando revisaste todo. Diseñada específicamente para despachos que transcriben muchos RIF.",
      },
      {
        pain: "Buscas la tasa del BCV cada vez que facturas en divisas",
        solution:
          "Cuadre sincroniza la tasa oficial del BCV y la aplica automáticamente en cada documento. Tú registras en la moneda que te entregaron y el sistema convierte a bolívares con el soporte documentado.",
      },
      {
        pain: "No sabes qué clientes deben ni cuánto tiempo llevan debiendo",
        solution:
          "La antigüedad de saldos agrupa las cuentas por cobrar y pagar por rango de antigüedad, y el estado de cuenta en PDF por contacto te sirve para cobrar con un documento serio en la mano.",
      },
    ],
    features: [
      {
        title: "Carga Rápida Modo Despacho",
        text: "Transcripción continua tipo hoja de cálculo para registrar docenas de facturas en minutos, con lotes revisables antes de confirmar.",
      },
      {
        title: "Tasa BCV automática",
        text: "Sincronización de la tasa oficial del Banco Central de Venezuela y conversión automática entre Bs., USD y EUR.",
      },
      {
        title: "Validación de RIF SENIAT",
        text: "El sistema valida la estructura y el dígito verificador del RIF de cada contacto antes de guardarlo, con búsqueda por RIF o cédula.",
      },
      {
        title: "IVA por redondeo fiscal",
        text: "Ajuste manual del IVA por redondeo, como lo exige la práctica fiscal venezolana, sin descuadrar el asiento.",
      },
      {
        title: "Pagos, notas y anulaciones",
        text: "Registro de pagos parciales o totales, emisión, anulación controlada y comprobantes en PDF de cada movimiento.",
      },
      {
        title: "Notas de débito y crédito",
        text: "Emite notas de ajuste vinculadas a la factura de referencia, con su asiento contable y su efecto en los libros fiscales.",
      },
      {
        title: "Estados de cuenta y cobranza",
        text: "Antigüedad de saldos por contacto con estados de cuenta en PDF para cobrar más rápido a los clientes de tu despacho.",
      },
    ],
    faqs: [
      {
        q: "¿Puedo facturar en dólares o euros?",
        a: "Sí. Registras el documento en USD o EUR y el sistema convierte a bolívares con la tasa BCV vigente, dejando el soporte de la tasa usada. También puedes registrar directamente en bolívares.",
      },
      {
        q: "¿La Carga Rápida sirve para varios clientes a la vez?",
        a: "Sí. En un mismo lote puedes mezclar facturas de compras y ventas de distintos contactos: el sistema busca cada contacto por RIF o nombre, permite crearlo al vuelo y valida todo antes de confirmar.",
      },
      {
        q: "¿Qué pasa con el IGTF cuando el cliente paga en divisas?",
        a: "El sistema calcula el IGTF del 3% sobre los pagos en divisas y lo registra por documento, alimentando directamente la declaración de IGTF del período sin cálculos aparte.",
      },
    ],
    imageLabel: "Captura de la Carga Rápida de Facturas",
    closing:
      "Menos horas transcribiendo significa más clientes atendidos con la misma carga de trabajo. Pide la demo y prueba la Carga Rápida con tus propios documentos.",
  },

  "tasas-bcv-multimoneda": {
    path: "/modulos/tasas-bcv-multimoneda",
    group: "Contabilidad y operación",
    title: "Tasas BCV y Multimoneda Automáticas | Módulos de Cuadre",
    h1: "Tasa BCV automática y contabilidad en tres monedas",
    description:
      "Sincronización automática de la tasa BCV, operaciones en Bs., USD y EUR, diferencial cambiario por período e historial documentado con PDF.",
    icon: ICONS.cambio,
    intro: [
      "En Venezuela ningún número contable existe sin una tasa de cambio detrás. Cuadre sincroniza la tasa oficial del Banco Central de Venezuela y la aplica automáticamente en facturas, asientos, retenciones, nómina y libros: tú registras en la moneda del documento y el sistema hace la conversión con el soporte documentado.",
      "El módulo de Tasas BCV guarda el historial completo de tasas por empresa, permite registrar tasas manuales cuando tu operación lo requiere y emite el reporte en PDF que sustenta cada conversión ante una revisión. Cada tasa queda asociada a su fecha de vigencia, tal como la práctica fiscal exige.",
      "Y al cierre del período, el módulo de Diferencial Cambiario calcula la diferencia en cambio por período sobre los saldos en moneda extranjera, genera su asiento contable con un clic y lo reversa si necesitas rehacerlo, siempre con su PDF de soporte.",
    ],
    problems: [
      {
        pain: "Pasas la tasa del BCV a mano entre Excel, facturas y declaraciones",
        solution:
          "La tasa se sincroniza una vez y queda disponible para todo el sistema: la misma tasa del día se usa en la factura, el asiento, el libro fiscal y la nómina. Una sola fuente de verdad.",
      },
      {
        pain: "No tienes soporte de qué tasa usaste hace tres meses",
        solution:
          "El historial de tasas por empresa queda registrado con fecha de vigencia y se exporta en PDF: cuando el cliente o el auditor pregunte, muestras el documento y listo.",
      },
      {
        pain: "El diferencial cambiario lo calculas a mano y nunca cuadra a la primera",
        solution:
          "El sistema genera el diferencial cambiario del período automáticamente desde los saldos en moneda extranjera, crea el asiento contable y te deja reversarlo y rehacerlo hasta que cuadre con tu revisión.",
      },
    ],
    features: [
      {
        title: "Sincronización automática BCV",
        text: "La tasa oficial se actualiza en el sistema sin que la busques: disponible al instante para todos los módulos.",
      },
      {
        title: "Tasas manuales controladas",
        text: "Registra una tasa específica cuando tu operación o tu cliente lo exige, con el historial separado y documentado.",
      },
      {
        title: "Historial por empresa en PDF",
        text: "Reporte de tasas por fecha de vigencia, exportable a PDF para sustentar cualquier conversión.",
      },
      {
        title: "Tres monedas: Bs., USD y EUR",
        text: "Registra documentos y saldos en la moneda que uses, con conversión oficial a bolívares en todo el sistema.",
      },
      {
        title: "Diferencial cambiario por período",
        text: "Cálculo automático de la diferencia en cambio, asiento contable generado y reverso controlado.",
      },
      {
        title: "Libros fiscales en bolívares",
        text: "Los Libros de Compras y Ventas se emiten en VES a tasa BCV, como los pide el SENIAT, sin rehacer nada.",
      },
    ],
    faqs: [
      {
        q: "¿Cuántas veces al día se actualiza la tasa?",
        a: "El sistema sincroniza la tasa oficial publicada por el BCV, que se emite por día bancario. Esa tasa queda asociada a su fecha de vigencia y es la que usan todos los módulos hasta que cambie.",
      },
      {
        q: "¿Puedo tener tasas distintas en dos empresas?",
        a: "Sí. El historial de tasas se maneja por empresa: cada RIF lleva su propia serie de tasas, útil cuando necesitas documentar acuerdos o tasas manuales específicas por cliente.",
      },
      {
        q: "¿El diferencial cambiario genera su asiento solo?",
        a: "Sí. Al generar el diferencial del período, el sistema crea el asiento contable con las cuentas de diferencia en cambio del plan VEN-NIF, y puedes reversarlo con un clic si tu revisión lo requiere.",
      },
    ],
    imageLabel: "Captura del módulo de tasas BCV",
    closing:
      "Una sola tasa para todo el sistema: facturas, asientos, nómina, libros y declaraciones hablan el mismo idioma. Pide la demo y revisa el historial documentado.",
  },

  "ajuste-inflacion": {
    path: "/modulos/ajuste-inflacion",
    group: "Contabilidad y operación",
    title: "Ajuste por Inflación NIC 29 y Depreciación de Activos | Cuadre",
    h1: "Ajuste por inflación NIC 29 y depreciación de activos fijos",
    description:
      "Cálculo y registro del ajuste por inflación NIC 29 con soporte en PDF, depreciación mensual de activos fijos con su asiento automático y reverso controlado.",
    icon: ICONS.inflacion,
    intro: [
      "El ajuste por inflación bajo la NIC 29 sigue siendo obligatorio en Venezuela, y es el punto donde más despachos se traban al cierre. Cuadre calcula y registra el ajuste inicial y posterior por inflación sobre las partidas no monetarias, genera el asiento contable con las cuentas de reexpresión del plan VEN-NIF y emite el soporte en PDF para tu expediente.",
      "El módulo de Activos Fijos completa el cierre: registras cada activo con su vida útil y método, el sistema genera la depreciación mensual con su asiento contable automático y permite reversar el período si cambió algún parámetro. Todo queda en el reporte de depreciaciones en PDF, listo para el cliente o el auditor.",
      "La ventaja real: el ajuste por inflación y la depreciación se contabilizan con las mismas cuentas del plan VEN-NIF PYME que usa todo el sistema. No hay hojas de cálculo paralelas ni ajustes 'fuera del sistema' que nadie entiende en el siguiente período.",
    ],
    problems: [
      {
        pain: "El ajuste por inflación lo haces en una hoja de Excel que solo tú entiendes",
        solution:
          "Cuadre calcula el ajuste dentro del sistema, sobre las partidas no monetarias de la misma contabilidad, con las cuentas de reexpresión del plan y su asiento registrado. El expediente queda en el sistema, no en tu computadora.",
      },
      {
        pain: "La depreciación se calcula a mano cada mes y hay errores de fechas y montos",
        solution:
          "Registras el activo con su parámetro una sola vez: el sistema genera la depreciación mensual correcta, crea el asiento y acumula el histórico. Si cambias un parámetro, reversas el período y lo vuelves a generar.",
      },
      {
        pain: "Al auditor le pides el soporte del ajuste y no lo tienes formal",
        solution:
          "Cada ajuste y cada depreciación emiten su PDF de soporte con el detalle de los cálculos: entregas un documento formal, no capturas de Excel.",
      },
    ],
    features: [
      {
        title: "Ajuste inicial y posterior NIC 29",
        text: "Cálculo sobre las partidas no monetarias con las cuentas de reexpresión del plan VEN-NIF PYME.",
      },
      {
        title: "Asiento de reexpresión automático",
        text: "El ajuste se contabiliza con su asiento publicado en el período, no en hojas paralelas.",
      },
      {
        title: "Soporte en PDF",
        text: "Cada ajuste emite su PDF con el detalle del cálculo, listo para el expediente o la revisión.",
      },
      {
        title: "Activos fijos con parámetros por activo",
        text: "Vida útil, método y valor residual por activo, con acumulado calculado por el sistema.",
      },
      {
        title: "Depreciación mensual con asiento",
        text: "Generación por período con su asiento contable automático y reverso controlado antes de publicar.",
      },
      {
        title: "Reporte de depreciaciones en PDF",
        text: "El histórico completo de depreciaciones por activo y período, exportable para el cliente o el auditor.",
      },
    ],
    faqs: [
      {
        q: "¿El sistema calcula el ajuste por inflación de forma automática?",
        a: "El sistema calcula el ajuste sobre las partidas no monetarias según la NIC 29, genera el asiento con las cuentas de reexpresión y emite el soporte PDF. Tú revisas, aplicas y queda contabilizado en el período.",
      },
      {
        q: "¿Puedo reversar una depreciación ya generada?",
        a: "Sí. La depreciación por período se puede reversar y volver a generar, útil cuando corriges la vida útil de un activo o incorporas uno nuevo. El histórico queda trazable en la bitácora.",
      },
      {
        q: "¿El ajuste por inflación afecta mis estados financieros?",
        a: "Sí, y esa es la ventaja: al estar contabilizado en el sistema, el Estado de Situación Financiera y el Estado de Resultados reflejan la reexpresión sin pasos manuales adicionales.",
      },
    ],
    imageLabel: "Captura del módulo de ajuste por inflación",
    closing:
      "El cierre técnico que antes te tomaba días de Excel queda contabilizado dentro del sistema, con soporte formal. Pide la demo y revisa el cálculo con tus propios activos.",
  },

  // ========================================================================
  // TRIBUTACIÓN SENIAT
  // ========================================================================
  "tributario-seniat": {
    path: "/modulos/tributario-seniat",
    group: "Tributación SENIAT",
    title: "Declaraciones y Retenciones SENIAT: IVA, ISLR e IGTF | Cuadre",
    h1: "Tributación SENIAT lista para presentar",
    description:
      "Declaración de IVA Forma 30, IGTF 3%, retenciones de IVA en TXT de 13 columnas, retenciones de ISLR en XML + Planilla ARC e impuestos municipales.",
    icon: ICONS.tributario,
    intro: [
      "El miedo número uno de todo contribuyente venezolano es el SENIAT. Cuadre genera los entregables fiscales en los formatos exactos que pide el portal: la declaración de IVA en Forma 30 (con las 27 casillas y el arrastre del crédito residual), el IGTF del 3% sobre pagos en divisas, y las retenciones con sus archivos oficiales.",
      "Las retenciones de IVA salen en el TXT de 13 columnas y las retenciones de ISLR se calculan según el Decreto 1.808 con exportación XML + Planilla ARC por agente de retención, además del listado ARC consolidado. El ISAE municipal y los impuestos municipales también se determinan y se presentan desde el sistema, con planilla PDF de cada declaración.",
      "Este módulo es el hub del ciclo fiscal completo: desde los Libros de Compras y Ventas que alimentan el IVA, hasta los parámetros fiscales (UT, conceptos de retención, alícuotas) centralizados y editables cuando la norma cambia.",
    ],
    problems: [
      {
        pain: "Cada declaración la armas en Excel y le copias números a mano al portal del SENIAT",
        solution:
          "Cuadre determina cada declaración desde tu propia operación registrada: la Forma 30 sale con sus casillas calculadas, el TXT de retenciones sale listo para cargar y cada planilla se descarga en PDF. Copiar y pegar desaparece del proceso.",
      },
      {
        pain: "Vives con el miedo de una multa por un formato que ya cambió",
        solution:
          "Los formatos oficiales (Forma 30, TXT 13 columnas, XML + ARC del Decreto 1.808) viven actualizados en la nube: cuando el SENIAT cambia una regla, se aplica en el sistema sin reinstalar nada.",
      },
      {
        pain: "No hay conexión entre lo que tu cliente facturó y lo que declaras",
        solution:
          "Todo sale de la misma base de datos: la factura alimenta el Libro de Ventas, el Libro alimenta la Forma 30 y la declaración deja su planilla PDF. Un solo hilo del documento al portal.",
      },
    ],
    features: [
      {
        title: "IVA Forma 30 / 99030",
        text: "Determinación automática con 27 casillas, ajustes manuales controlados y arrastre del crédito residual.",
      },
      {
        title: "IGTF 3%",
        text: "Cálculo del IGTF sobre pagos en divisas, separado entre percibido y soportado, con su planilla PDF.",
      },
      {
        title: "Retenciones de IVA (TXT 13 columnas)",
        text: "Comprobantes de retención en PDF y archivo TXT listo para cargar en el portal del SENIAT.",
      },
      {
        title: "Retenciones de ISLR (XML + ARC)",
        text: "Cálculo según Decreto 1.808 por concepto y tipo de persona, XML oficial y Planilla ARC individual y consolidada.",
      },
      {
        title: "Declaración de ISLR definitiva y estimada",
        text: "Con importación desde tu contabilidad, desgravámenes, anticipos y papeles de trabajo DPJ 99026.",
      },
      {
        title: "Impuestos municipales (ISAE)",
        text: "Determinación, presentación y planilla PDF del impuesto de actividades económicas ante tu municipio.",
      },
      {
        title: "Libros de Compras y Ventas",
        text: "Libros fiscales en bolívares a tasa BCV, coherentes con tus declaraciones de IVA.",
      },
      {
        title: "Parámetros fiscales actualizables",
        text: "UT, conceptos de retención ISLR y porcentajes centralizados en un módulo editable con vigencias.",
      },
    ],
    faqs: [
      {
        q: "¿Los formatos que genera son los oficiales del SENIAT?",
        a: "Sí: la Forma 30 del IVA, el TXT de 13 columnas de retenciones de IVA, el XML y la Planilla ARC de retenciones de ISLR según el Decreto 1.808 y las planillas PDF de cada declaración. Se actualizan en la nube cuando la norma cambia.",
      },
      {
        q: "¿Puedo llevar el ciclo fiscal de varios RIF con una cuenta?",
        a: "Sí. Cada empresa (RIF) tiene su propio ciclo fiscal aislado: sus declaraciones, sus libros, sus retenciones y sus parámetros. Cambias de empresa desde el panel y todo se filtra automáticamente.",
      },
      {
        q: "¿El sistema determina la declaración o solo la lleno a mano?",
        a: "El sistema determina automáticamente desde la operación registrada (facturas, retenciones, libros), te permite ajustar casillas específicas con control de cambios y luego presentar y registrar el pago con su planilla.",
      },
    ],
    imageLabel: "Captura del módulo de declaraciones SENIAT",
    closing:
      "Cada declaración sale con su planilla PDF y sus archivos de carga. Menos riesgo de multas, menos retro-correcciones y un cumplimiento que puedes mostrarle a tu cliente.",
  },

  "declaracion-iva": {
    path: "/modulos/declaracion-iva",
    group: "Tributación SENIAT",
    title: "Declaración de IVA Forma 30 Automática | Módulos de Cuadre",
    h1: "Declaración de IVA en Forma 30, sin hojas de cálculo",
    description:
      "Determinación automática de la declaración de IVA en Forma 30 con 27 casillas, arrastre de crédito residual, presentación, pago y planilla PDF.",
    icon: ICONS.documento,
    intro: [
      "La declaración mensual de IVA es el trámite más repetido del calendario venezolano y el que más tiempo roba. Cuadre determina la Forma 30 automáticamente desde tus Libros de Compras y Ventas: calcula cada casilla, aplica el arrastre del crédito fiscal residual del período anterior y te deja ajustar las casillas específicas que la práctica exige, siempre con control de cambios.",
      "El flujo completo vive en el sistema: determinas la declaración, la presentas (queda marcada con su fecha y número), registras el pago y descargas la planilla oficial en PDF. Las declaraciones históricas quedan archivadas por período, así el expediente fiscal de cada RIF está ordenado sin carpetas dispersas.",
      "Y porque todo sale de la misma base de datos, si en el mes corregiste una factura o una retención, el recálculo de la declaración refleja la corrección: no hay dos versiones de la verdad compitiendo entre Excel y el portal.",
    ],
    problems: [
      {
        pain: "Armas la Forma 30 casilla por casilla copiando del Libro de Ventas",
        solution:
          "La determinación automática lee tus libros fiscales del período y llena las 27 casillas con el cálculo trazable. Tú revisas y ajustas lo que corresponda, no transcribes nada.",
      },
      {
        pain: "Perdiste el crédito fiscal residual de un cliente porque nadie lo llevó",
        solution:
          "El sistema arrastra el crédito residual entre períodos automáticamente: lo que no se aprovechó un mes queda disponible al siguiente, como establece la norma.",
      },
      {
        pain: "No sabes cuáles declaraciones de tu cartera ya se presentaron y cuáles no",
        solution:
          "Cada declaración registra su estado: determinada, presentada y pagada, con fechas. Desde el listado ves el estado fiscal completo de todos tus RIF en una pantalla.",
      },
    ],
    features: [
      {
        title: "Determinación automática Forma 30",
        text: "Las 27 casillas calculadas desde los Libros de Compras y Ventas del período, con detalle trazable.",
      },
      {
        title: "Arrastre de crédito residual",
        text: "El crédito fiscal no aprovechado se arrastra al período siguiente sin llevarlo a mano.",
      },
      {
        title: "Ajustes controlados por casilla",
        text: "Modifica casillas específicas cuando la práctica lo exige; el sistema deja el rastro del cambio.",
      },
      {
        title: "Presentación y pago registrados",
        text: "Marca la declaración como presentada y pagada con fechas, para un expediente fiscal ordenado.",
      },
      {
        title: "Planilla oficial en PDF",
        text: "Cada declaración emite su planilla en PDF con el formato del formulario para tu archivo o el del cliente.",
      },
      {
        title: "Histórico por empresa",
        text: "Todas las declaraciones del RIF archivadas por período, con su estado y sus montos.",
      },
    ],
    faqs: [
      {
        q: "¿La Forma 30 sale lista para transcribir al portal del SENIAT?",
        a: "Sí. La determinación calcula cada casilla según el formulario oficial y la planilla PDF te sirve de guía para cargar al portal o de soporte para el expediente del cliente.",
      },
      {
        q: "¿Qué pasa si determino mal una declaración?",
        a: "Puedes eliminar la declaración determinada y recalcularla, o ajustar casillas específicas con control de cambios. Además, los cierres con prorrata, reversos e históricos están soportados por el sistema.",
      },
      {
        q: "¿Sirve para contribuyentes ordinarios y especiales?",
        a: "Sí. La Forma 30 se determina según la operación registrada en los libros de cada empresa; los parámetros fiscales del RIF se configuran al crear la empresa.",
      },
    ],
    imageLabel: "Captura de la declaración de IVA Forma 30",
    closing:
      "La declaración más repetida del calendario venezolano, resuelta en minutos y con el expediente archivado. Pide la demo y determina una Forma 30 con datos de prueba.",
  },

  retenciones: {
    path: "/modulos/retenciones",
    group: "Tributación SENIAT",
    title: "Retenciones de IVA e ISLR: TXT 13 Columnas y XML ARC | Cuadre",
    h1: "Retenciones de IVA e ISLR en los formatos oficiales",
    description:
      "Retenciones de IVA en TXT de 13 columnas con comprobante PDF y retenciones de ISLR según Decreto 1.808 con XML oficial y Planilla ARC individual y consolidada.",
    icon: ICONS.descarga,
    intro: [
      "Las retenciones son donde los sistemas genéricos fallan más: no conocen el TXT de 13 columnas del IVA ni el XML del Decreto 1.808. Cuadre registra cada retención con su agente, su concepto y su base, calcula el ISLR retenido según el Decreto 1.808 por tipo de persona y concepto, y produce los archivos oficiales listos para el portal del SENIAT.",
      "Del lado del IVA, cada comprobante de retención emite su PDF y el período genera el TXT de 13 columnas completo. Del lado del ISLR, el sistema exporta el XML oficial y la Planilla ARC individual por agente de retención, más el listado ARC consolidado por período: el paquete completo que el cliente necesita para cumplir.",
      "Todo queda vinculado: la retención afecta la factura, el asiento contable y la declaración del período. Si anulas o corriges una retención, el efecto se propaga sin dejar números huérfanos.",
    ],
    problems: [
      {
        pain: "Llenas el TXT de retenciones de IVA a mano y el portal lo rechaza",
        solution:
          "El sistema genera el TXT de 13 columnas con la estructura exacta del SENIAT: registras las retenciones una vez y descargas el archivo listo para cargar.",
      },
      {
        pain: "Calcular el ISLR retenido por concepto y tipo de persona es un laberinto",
        solution:
          "Cuadre aplica el Decreto 1.808 con sus conceptos y porcentajes por tipo de persona (parametrizables): registras base y concepto, el sistema calcula y produce el XML + Planilla ARC.",
      },
      {
        pain: "Armar el listado ARC consolidado del período toma toda una tarde",
        solution:
          "El listado ARC consolidado por período (y el individual por agente de retención) se emite en PDF con un clic, listo para el expediente o para entregarle al cliente.",
      },
    ],
    features: [
      {
        title: "TXT de 13 columnas para el SENIAT",
        text: "Archivo oficial de retenciones de IVA por período, listo para cargar en el portal.",
      },
      {
        title: "Comprobante de retención en PDF",
        text: "Cada retención emite su comprobante con los datos del agente y del sujeto retenido.",
      },
      {
        title: "Cálculo ISLR Decreto 1.808",
        text: "Por concepto y tipo de persona, con los porcentajes parametrizables en el módulo de parámetros fiscales.",
      },
      {
        title: "XML oficial de retenciones ISLR",
        text: "Exportación en el formato XML que exige el SENIAT para las retenciones de ISLR.",
      },
      {
        title: "Planilla ARC individual y consolidada",
        text: "ARC por agente de retención y listado consolidado del período, ambos en PDF.",
      },
      {
        title: "Retenciones vinculadas a la operación",
        text: "Cada retención se conecta con su factura y su asiento: corregir una, corrige el efecto completo.",
      },
    ],
    faqs: [
      {
        q: "¿El XML de retenciones de ISLR sirve para cualquier cliente?",
        a: "Sí. El XML se genera por empresa (agente de retención) y período, con los conceptos y tipos de persona del Decreto 1.808. Los conceptos son parametrizables si la norma agrega códigos nuevos.",
      },
      {
        q: "¿Puedo anular una retención mal registrada?",
        a: "Sí. Las retenciones tienen control de estado: las anulas o corriges y el sistema ajusta el efecto en la declaración y los comprobantes, dejando el rastro en la auditoría.",
      },
      {
        q: "¿Las retenciones alimentan la declaración de IVA?",
        a: "Sí. Las retenciones soportadas y practicadas quedan reflejadas en los libros y en la determinación de la Forma 30, sin duplicar el registro.",
      },
    ],
    imageLabel: "Captura del módulo de retenciones",
    closing:
      "Registra la retención una vez y descarga el paquete oficial completo: TXT, XML, ARC y comprobantes. Pide la demo y genera los archivos con datos de prueba.",
  },

  "declaracion-islr": {
    path: "/modulos/declaracion-islr",
    group: "Tributación SENIAT",
    title: "Declaración de ISLR con Papeles de Trabajo DPJ 99026 | Cuadre",
    h1: "Declaración de ISLR definitiva y estimada con papeles de trabajo",
    description:
      "ISLR definitiva y estimada con importación desde tu contabilidad, rubros, desgravámenes, anticipos, provisión mensual y papeles de trabajo DPJ 99026 en Excel y PDF.",
    icon: ICONS.calculadora,
    intro: [
      "La declaración anual de ISLR es la más técnica del año: enriquecimiento neto global, rubros, desgravámenes, anticipos y provisiones. Cuadre estructura todo el ejercicio dentro del sistema: creas el ejercicio fiscal, importas los datos desde tu propia contabilidad o cargas los rubros manualmente, agregas los desgravámenes y los pagos anticipados, y determinas la declaración definitiva o estimada.",
      "El detalle que los contadores agradecen: los papeles de trabajo según el formato DPJ 99026 se generan desde el sistema en Excel y en PDF, con la conciliación entre la contabilidad y la declaración. Ya no construyes el anexo a mano: el sistema lo produce del mismo origen de datos que la contabilidad que llevas todo el año.",
      "Además, la provisión mensual del ISLR se lleva dentro de la contabilidad (con su cuenta de gasto dedicada), así el cliente no recibe un golpe de gasto en diciembre que nadie presupuestó.",
    ],
    problems: [
      {
        pain: "Cada ISLR anual lo calculas en Excel desde cero y con miedo al error",
        solution:
          "El ejercicio de ISLR vive en el sistema: importas los datos de contabilidad, cargas desgravámenes y anticipos, y determinas la definitiva o la estimada con el cálculo trazable. El expediente completo queda archivado.",
      },
      {
        pain: "Los papeles de trabajo del DPJ 99026 te toman días de copiar y pegar",
        solution:
          "Los papeles de trabajo se generan en Excel y PDF desde el sistema, con la conciliación contabilidad ↔ declaración ya hecha. Entregas el anexo formal el mismo día.",
      },
      {
        pain: "El cliente recibe el gasto de ISLR de golpe en diciembre",
        solution:
          "La provisión mensual del ISLR se registra en la contabilidad todo el año: el gasto queda distribuido y el pago anual no sorprende a nadie.",
      },
    ],
    features: [
      {
        title: "Declaración definitiva y estimada",
        text: "Determinación del enriquecimiento neto global con el flujo completo: rubros, desgravámenes y anticipos.",
      },
      {
        title: "Importación desde tu contabilidad",
        text: "Los rubros se alimentan de la contabilidad que llevas en Cuadre, sin rehacer cálculos en hojas aparte.",
      },
      {
        title: "Papeles de trabajo DPJ 99026",
        text: "Generación en Excel y PDF con la conciliación entre contabilidad y declaración, listos para anexar.",
      },
      {
        title: "Desgravámenes y pagos anticipados",
        text: "Registro controlado de cada desgravamen y anticipo con su efecto en la determinación.",
      },
      {
        title: "Provisión mensual en contabilidad",
        text: "El gasto de ISLR se provisiona cada mes con su cuenta dedicada del plan VEN-NIF.",
      },
      {
        title: "Planilla oficial en PDF",
        text: "Cada declaración emite su planilla y registra su estado: presentada y pagada con fechas.",
      },
    ],
    faqs: [
      {
        q: "¿Qué son los papeles de trabajo DPJ 99026?",
        a: "Es el formato de papeles de trabajo que concilia la contabilidad con la declaración de ISLR. Cuadre los genera en Excel y PDF desde los mismos datos del sistema, con la conciliación ya calculada.",
      },
      {
        q: "¿Puedo declarar empresas que no llevan contabilidad completa en Cuadre?",
        a: "Sí. Además de importar desde la contabilidad, puedes cargar los rubros manualmente: el sistema determina igual y guarda el expediente del ejercicio.",
      },
      {
        q: "¿La estimada y la definitiva se llevan por separado?",
        a: "Sí. Cada ejercicio de ISLR permite determinar la estimada (con sus anticipos) y la definitiva, ambas con su planilla y su registro de presentación y pago.",
      },
    ],
    imageLabel: "Captura de los papeles de trabajo ISLR DPJ 99026",
    closing:
      "La declaración más técnica del año, con expediente completo y papeles de trabajo formales. Pide la demo y recorre un ejercicio de ISLR de principio a fin.",
  },

  igtf: {
    path: "/modulos/igtf",
    group: "Tributación SENIAT",
    title: "Declaración de IGTF 3% sobre Pagos en Divisas | Cuadre",
    h1: "IGTF del 3% calculado y declarado desde el sistema",
    description:
      "Cálculo del IGTF 3% sobre pagos en divisas, separado entre percibido y soportado, por documento y por período, con determinación, presentación y planilla PDF.",
    icon: ICONS.banco,
    intro: [
      "El Impuesto a las Grandes Transacciones Financieras llegó para quedarse en la práctica contable venezolana, y su cálculo por documento es fácil de olvidar. Cuadre registra el IGTF por documento cuando el pago se hace en divisas, lo separa entre IGTF percibido (tu cliente lo cobra) e IGTF soportado (tu cliente lo paga), y acumula el período automáticamente.",
      "La declaración mensual del IGTF sigue el mismo flujo disciplinado del resto del sistema: determinas el período desde los documentos registrados, ajustas si la práctica lo requiere, presentas, registras el pago y descargas la planilla oficial en PDF. El histórico del RIF queda archivado por período con su estado.",
      "El resultado: el 3% deja de ser un cálculo mental al final del mes y se convierte en un dato que ya estaba registrado cuando se pagó la factura.",
    ],
    problems: [
      {
        pain: "El IGTF lo calculas al final del mes sobre montos aproximados",
        solution:
          "El IGTF se registra por documento en el momento del pago en divisas: el período se acumula solo, con el detalle por factura si el SENIAT o el cliente lo pide.",
      },
      {
        pain: "Confundes IGTF percibido con IGTF soportado al declarar",
        solution:
          "El sistema los lleva separados: percibido cuando tu cliente cobra en divisas y soportado cuando paga. La determinación del período los presenta correctamente.",
      },
      {
        pain: "No llevas el histórico de IGTF de cada RIF",
        solution:
          "Cada declaración queda archivada con su período, montos, fecha de presentación y pago, y su planilla PDF descargable.",
      },
    ],
    features: [
      {
        title: "IGTF por documento",
        text: "El 3% se calcula en el momento del pago en divisas, no al final del mes con aproximaciones.",
      },
      {
        title: "Percibido y soportado separados",
        text: "El sistema distingue el IGTF que tu cliente cobra del que paga, con el tratamiento correcto en la declaración.",
      },
      {
        title: "Determinación del período",
        text: "El total del período se determina desde los documentos registrados, con ajustes controlados.",
      },
      {
        title: "Presentación y pago con fechas",
        text: "Cada declaración registra su estado fiscal para un expediente ordenado por RIF.",
      },
      {
        title: "Planilla oficial en PDF",
        text: "La planilla de la declaración de IGTF se descarga en PDF para el portal o el archivo.",
      },
      {
        title: "Efecto en la contabilidad",
        text: "El IGTF registrado por documento alimenta el asiento y los libros sin registro duplicado.",
      },
    ],
    faqs: [
      {
        q: "¿El IGTF aplica a todos los pagos en divisas?",
        a: "El IGTF del 3% aplica sobre los pagos en divisas según la normativa vigente. El sistema lo calcula por documento cuando el pago se registra en moneda extranjera y lo acumula en el período correspondiente.",
      },
      {
        q: "¿Puedo corregir el IGTF de un documento ya registrado?",
        a: "Sí. Ajustas el documento o la declaración del período con control de cambios; el recálculo refleja la corrección sin registros duplicados.",
      },
      {
        q: "¿El sistema distingue si soy el que cobra o el que paga en divisas?",
        a: "Sí. El IGTF percibido (cobros) y el IGTF soportado (pagos) se registran por separado y la determinación los trata según corresponda en la declaración.",
      },
    ],
    imageLabel: "Captura del módulo de declaraciones IGTF",
    closing:
      "El impuesto nuevo del calendario venezolano, controlado por documento y declarado en minutos. Pide la demo y revisa una determinación de IGTF completa.",
  },

  "impuestos-municipales": {
    path: "/modulos/impuestos-municipales",
    group: "Tributación SENIAT",
    title: "Impuestos Municipales e ISAE por Municipio | Módulos de Cuadre",
    h1: "Impuestos municipales e ISAE determinados por municipio",
    description:
      "Determinación del ISAE e impuestos municipales por alicuota del municipio, con presentación, pago, planilla PDF y control del expediente por RIF.",
    icon: ICONS.municipio,
    intro: [
      "Cada municipio tiene su alícuota y su trámite, y el impuesto de actividades económicas se paga todos los meses igual que el IVA. Cuadre determina el ISAE e impuestos municipales según la alícuota configurada para cada empresa, sobre los ingresos declarados del período, con el flujo completo: determinar, ajustar, presentar, pagar y descargar la planilla en PDF.",
      "Como cada empresa (RIF) lleva su configuración, puedes llevar la cartera completa de clientes en municipios distintos sin confundir alícuotas ni base imponible. El listado de declaraciones municipales muestra el estado de cada RIF: qué se determinó, qué se presentó y qué se pagó.",
      "Y porque el impuesto se calcula desde la misma base de datos que la facturación, la base imponible municipal coincide con lo que realmente facturó el cliente en el período.",
    ],
    problems: [
      {
        pain: "Llevas la alícuota de cada municipio en una nota de bloc",
        solution:
          "Cada empresa tiene su configuración municipal en el sistema: alícuota y parámetros por RIF, sin depender de la memoria ni de chats de WhatsApp.",
      },
      {
        pain: "La base imponible municipal no cuadra con lo facturado",
        solution:
          "La determinación se calcula desde los ingresos registrados en el sistema: la base municipal es la misma que la contabilidad y los libros, sin descuadres.",
      },
      {
        pain: "No sabes qué municipios de tu cartera están al día",
        solution:
          "El listado de impuestos municipales muestra el estado de cada declaración por empresa y período: determinada, presentada y pagada, con fechas.",
      },
    ],
    features: [
      {
        title: "Alícuota por empresa",
        text: "Cada RIF configura su alícuota municipal según su municipio de actividades económicas.",
      },
      {
        title: "Determinación desde la facturación",
        text: "La base imponible sale de los ingresos del período registrados en el mismo sistema.",
      },
      {
        title: "Ajustes controlados",
        text: "Modifica la determinación cuando el municipio lo exige, con el rastro del cambio registrado.",
      },
      {
        title: "Presentación y pago con fechas",
        text: "Cada declaración registra su estado para el control de la cartera completa.",
      },
      {
        title: "Planilla municipal en PDF",
        text: "La planilla de cada declaración se descarga para el trámite o el expediente del cliente.",
      },
      {
        title: "Histórico por empresa y período",
        text: "Todas las declaraciones municipales del RIF archivadas y consultables.",
      },
    ],
    faqs: [
      {
        q: "¿El sistema sirve para cualquier municipio?",
        a: "Sí. La alícuota y los parámetros se configuran por empresa, así el cálculo se adapta al municipio donde el cliente ejerce sus actividades económicas.",
      },
      {
        q: "¿Puedo llevar clientes en municipios distintos con una cuenta?",
        a: "Sí. Cada empresa (RIF) tiene su configuración municipal aislada, y el listado muestra el estado de la cartera completa sin mezclar clientes.",
      },
      {
        q: "¿La planilla sirve para el trámite presencial?",
        a: "La planilla PDF formaliza la declaración calculada: la usas de soporte para el trámite municipal o la entregas al cliente como parte del expediente.",
      },
    ],
    imageLabel: "Captura del módulo de impuestos municipales",
    closing:
      "El impuesto que casi ningún sistema considera, determinado por municipio y con expediente ordenado. Pide la demo y configura un RIF municipal de prueba.",
  },

  // ========================================================================
  // NÓMINA
  // ========================================================================
  nomina: {
    path: "/modulos/nomina",
    group: "Nómina",
    title: "Sistema de Nómina para Venezuela: LOTTT, IVSS, FAOV e INCES | Cuadre",
    h1: "Nómina venezolana calculada según la ley vigente",
    description:
      "Nómina con IVSS, FAOV, INCES, LOPCYMAT y LPPSS según la ley, prestaciones LOTTT art. 142, liquidaciones y TXT bancario. Nómina en la nube para Venezuela.",
    icon: ICONS.nomina,
    intro: [
      "La nómina es donde más se puede equivocar un contador en Venezuela: topes del IVSS, salario integral del FAOV, retención del INCES solo al pagar utilidades, la LPPSS mensual ante el SENIAT… Cuadre aplica el marco legal venezolano con base legal verificada artículo por artículo: LOTTT y su Reglamento, Ley del Seguro Social, Decreto 3.895 (RPE), FAOV, Ley del INCES, LOPCYMAT, LPPSS y Decreto 1.808 para la retención de ISLR a empleados.",
      "Cada corrida (mensual o quincenal) calcula asignaciones y deducciones por empleado, genera el asiento contable automático con todas las provisiones laborales, emite recibos de pago en PDF y produce el TXT bancario validado para pagar por el banco. Las prestaciones sociales se acumulan como garantía de prestaciones según el art. 142 de la LOTTT y la liquidación calcula la opción A (garantía + intereses BCV) y la opción B (30 días por año) tomando siempre la mayor, como manda la ley.",
      "Los parafiscales salen listos para el trámite: TXT de FAOV, XML de retención de ISLR a empleados y el TXT para el sistema bancario (Tiuna), además de las planillas del IVSS. Y si tu cliente tiene conceptos raros de nómina —bonos, cestaticket con excedente LPPSS, bono de fin de año— los conceptos personalizados y los parámetros editables te cubren.",
    ],
    problems: [
      {
        pain: "Calculas la nómina en Excel con fórmulas que rompe cada nuevo caso",
        solution:
          "Cuadre calcula cada corrida con los parámetros legales vigentes y la base legal documentada en cada parámetro: topes del IVSS, salario integral del FAOV, retención del INCES. Los casos raros (préstamos, ausencias, horas extras) están soportados por el sistema.",
      },
      {
        pain: "Prestaciones y liquidaciones: dudas entre opción A y opción B",
        solution:
          "El sistema acumula la garantía de prestaciones trimestral con intereses a tasa promedio BCV y calcula la liquidación por las dos vías de la LOTTT art. 142, tomando siempre la mayor, con previsualización antes de liquidar.",
      },
      {
        pain: "Pagar la nómina por el banco implica armar el TXT a mano",
        solution:
          "El TXT bancario se genera desde la corrida y se valida antes de descargarlo: si falta un dato o un monto no cuadra, el sistema te lo marca antes de que el banco rechace el archivo.",
      },
    ],
    features: [
      {
        title: "IVSS, paro forzoso y FAOV exactos",
        text: "Topes legales aplicados correctamente: SSO topeado a 5 salarios mínimos, RPE a 10, FAOV sobre salario integral sin tope.",
      },
      {
        title: "INCES solo cuando corresponde",
        text: "2% patronal para entidades con 5 o más trabajadores y retención de 0,5% al pagar utilidades o bono de fin de año, como exige la ley.",
      },
      {
        title: "LOPCYMAT y LPPSS",
        text: "Riesgo laboral configurable por empresa (0,75%–10%) y contribución especial de pensiones del 9% declarada mensualmente.",
      },
      {
        title: "Garantía de prestaciones y liquidaciones",
        text: "Acumulación por trimestre según LOTTT art. 142, intereses a tasa promedio BCV y finiquito con previsualización antes de liquidar.",
      },
      {
        title: "Vacaciones, bono de fin de año y utilidades",
        text: "Provisiones mensuales automáticas y pago de beneficios con su asiento contable y retención INCES cuando aplica.",
      },
      {
        title: "Recibos, ARC y TXT bancario",
        text: "Recibo de pago por empleado en PDF, constancias y ficha ARC, y archivo TXT bancario validado antes de descargar.",
      },
      {
        title: "Importación de empleados y novedades",
        text: "Carga masiva de planilla desde plantilla CSV y emparejamiento de novedades (ausencias, horas extras, préstamos).",
      },
      {
        title: "Parámetros legales editables",
        text: "UT, salario mínimo, tasas de interés de prestaciones y alícuotas por empresa, con base legal documentada en cada parámetro.",
      },
    ],
    faqs: [
      {
        q: "¿El sistema calcula la nómina quincenal y mensual?",
        a: "Sí. La frecuencia se configura por empresa y cada corrida calcula asignaciones y deducciones por empleado, con su asiento contable, recibos en PDF y TXT bancario.",
      },
      {
        q: "¿Los parámetros se actualizan cuando cambia el salario mínimo o la UT?",
        a: "Sí. Los parámetros son editables por empresa con su base legal documentada: cuando el Ejecutivo o el IVSS cambian un valor, lo actualizas en el módulo de parámetros y las corridas siguientes lo aplican.",
      },
      {
        q: "¿La liquidación me muestra el cálculo antes de confirmar?",
        a: "Sí. La liquidación tiene previsualización: ves la opción A (garantía + intereses BCV) y la opción B (30 días por año) con el monto final que toma la mayor, y confirmas cuando revisaste todo.",
      },
    ],
    imageLabel: "Captura del módulo de nómina",
    closing:
      "Una nómina que se contabiliza sola: cada corrida genera el asiento con las cuentas laborales del plan VEN-NIF y sus provisiones. Pide la demo y revisa el detalle línea por línea.",
  },

  // ========================================================================
  // REPORTES Y NUBE
  // ========================================================================
  "libros-reportes": {
    path: "/modulos/libros-reportes",
    group: "Reportes y nube",
    title: "Libros Contables y Fiscales del SENIAT en PDF | Cuadre",
    h1: "Libros contables y fiscales listos para firmar",
    description:
      "Libro Diario, Mayor, Balance de Comprobación e Inventarios y Balances, más los Libros de Compras y Ventas del SENIAT en bolívares a tasa BCV, todo en PDF.",
    icon: ICONS.libros,
    intro: [
      "Al cierre del período el contador necesita entregar libros, no promesas. Cuadre genera los libros contables oficiales —Libro Diario, Mayor Analítico, Balance de Comprobación e Inventarios y Balances— con un clic y en PDF, siempre coherentes con los asientos publicados y los períodos cerrados.",
      "Del lado fiscal, los Libros de Compras y Ventas salen en bolívares a tasa BCV listos para el SENIAT, alimentados por las mismas facturas y retenciones que cargas durante el mes. La vigencia fiscal de cada libro se controla por período, así el libro de un mes ya declarado no cambia detrás de tu espalda.",
      "Y para la cobranza, la antigüedad de saldos agrupa las cuentas por cobrar y por pagar por rango de antigüedad, con estado de cuenta en PDF por cliente o proveedor: el documento que necesitas para cobrar con autoridad.",
    ],
    problems: [
      {
        pain: "Armas el Libro Diario y el Mayor copiando de Excel y cuadrando a mano",
        solution:
          "Los libros se generan directamente desde los asientos publicados del período: totales que cuadran de una vez, sin arrastrar fórmulas.",
      },
      {
        pain: "El Libro de Ventas en bolívares te obliga a convertir cada factura a mano",
        solution:
          "Los libros fiscales se emiten en VES a la tasa BCV registrada en el sistema, coherentes con la declaración de IVA del mismo período.",
      },
      {
        pain: "Para cobrarle a un cliente moroso no tienes un documento serio",
        solution:
          "La antigüedad de saldos y el estado de cuenta en PDF por contacto te dan el documento formal con la antigüedad de cada deuda.",
      },
    ],
    features: [
      {
        title: "Libros contables oficiales",
        text: "Diario, Mayor Analítico, Balance de Comprobación e Inventarios y Balances, exportables a PDF.",
      },
      {
        title: "Libros fiscales SENIAT",
        text: "Libro de Ventas y Libro de Compras en bolívares a tasa BCV, coherentes con tus declaraciones de IVA.",
      },
      {
        title: "Vigencia fiscal controlada",
        text: "Los libros de períodos ya declarados quedan fijados; las correcciones van con su rastro.",
      },
      {
        title: "Antigüedad de saldos",
        text: "Cobranza y cuentas por pagar por rango de antigüedad, con estado de cuenta PDF por cliente o proveedor.",
      },
      {
        title: "Bitácora de auditoría",
        text: "Historial de cambios y acciones por usuario, exportable a PDF, para sustentar revisiones y controles internos.",
      },
      {
        title: "Todo desde la misma base",
        text: "Un asiento publicado alimenta el Diario, el Mayor, el Balance y los libros fiscales a la vez.",
      },
    ],
    faqs: [
      {
        q: "¿Los libros salen con el formato que exige el Código de Comercio?",
        a: "Los libros contables (Diario, Mayor, Balance de Comprobación, Inventarios y Balances) se emiten en el formato clásico por período, en PDF, coherentes con los asientos publicados y los cierres de período.",
      },
      {
        q: "¿Los libros fiscales están en bolívares?",
        a: "Sí. El Libro de Ventas y el Libro de Compras se emiten en VES a la tasa BCV correspondiente, listos para el SENIAT y coherentes con la Forma 30 del período.",
      },
      {
        q: "¿Puedo generar los libros de un período ya cerrado?",
        a: "Sí. El cierre fija la vigencia fiscal de los libros, pero siempre puedes consultar y descargar el PDF de cualquier período histórico.",
      },
    ],
    imageLabel: "Captura de libros y reportes",
    closing:
      "Todo lo que el cliente pide al cierre —libros, soportes, estados de cuenta— sale del mismo sistema donde registraste la operación. Sin rehacer nada en Excel.",
  },

  "estados-financieros": {
    path: "/modulos/estados-financieros",
    group: "Reportes y nube",
    title: "Estados Financieros VEN-NIF con NIC 21 y NIC 29 | Cuadre",
    h1: "Estados financieros completos en PDF, listos para presentar",
    description:
      "Estado de Situación Financiera, Resultados, Cambios en el Patrimonio y Flujos de Efectivo con tratamiento NIC 21 y NIC 29, emitidos en PDF desde tu contabilidad.",
    icon: ICONS.estados,
    intro: [
      "El paquete de estados financieros es la cara visible de tu trabajo como contador: es lo que el cliente muestra al banco, al socio o al auditor. Cuadre emite los cuatro estados —Situación Financiera, Resultados, Cambios en el Patrimonio y Flujos de Efectivo— directamente desde la contabilidad del período, en PDF con formato profesional.",
      "El tratamiento técnico está incluido: NIC 21 para la conversión de operaciones en moneda extranjera y NIC 29 para la reexpresión por inflación, con la base en bolívares (VES) que la práctica venezolana exige. Los saldos provienen de los asientos publicados, del ajuste por inflación y de las depreciaciones registradas en el sistema: nada se vuelve a calcular fuera.",
      "Para el despacho, esto significa que el cierre mensual de cada cliente termina con un paquete completo: libros, estados financieros y soportes, todos emanados de la misma base de datos y descargables en el momento que el cliente los pide.",
    ],
    problems: [
      {
        pain: "Armas el balance general en Excel al final del año y reza para que cuadre",
        solution:
          "Los estados se generan desde la contabilidad publicada del período: activo, pasivo y patrimonio cuadran porque provienen del mismo libro mayor, no de una copia manual.",
      },
      {
        pain: "El flujo de efectivo lo calculas 'a ojo' con el cliente encima",
        solution:
          "El Estado de Flujos de Efectivo se produce desde los movimientos registrados, con la clasificación correcta entre operación, inversión y financiamiento.",
      },
      {
        pain: "No reflejas la inflación ni la moneda extranjera en los estados",
        solution:
          "El sistema aplica NIC 29 (reexpresión por inflación) y NIC 21 (moneda extranjera) sobre la base VES, con los ajustes ya contabilizados en los módulos correspondientes.",
      },
    ],
    features: [
      {
        title: "Estado de Situación Financiera",
        text: "Balance general en base VES con los saldos del libro mayor del período.",
      },
      {
        title: "Estado de Resultados",
        text: "Ingresos, costos y gastos del período con la reexpresión aplicada según la NIC 29.",
      },
      {
        title: "Cambios en el Patrimonio",
        text: "Movimiento del patrimonio entre períodos, coherente con los asientos de cierre y ajuste.",
      },
      {
        title: "Flujos de Efectivo",
        text: "Clasificación de los flujos entre operación, inversión y financiamiento desde los movimientos reales.",
      },
      {
        title: "NIC 21 y NIC 29 aplicadas",
        text: "Conversión de moneda extranjera y reexpresión por inflación integradas en la emisión.",
      },
      {
        title: "PDF profesional por período",
        text: "Cada estado se emite en PDF con formato de presentación para banco, socio o auditor.",
      },
    ],
    faqs: [
      {
        q: "¿Los estados financieros se generan por mes o por año?",
        a: "Por período contable: puedes emitir los cuatro estados de cualquier período abierto o cerrado, con los saldos acumulados según el rango del período.",
      },
      {
        q: "¿Cuadran automáticamente con el libro mayor?",
        a: "Sí. Los estados se calculan desde los asientos publicados y los ajustes contabilizados (inflación, depreciación, cierre), no desde cifras copiadas a mano.",
      },
      {
        q: "¿Puedo entregarlos al banco o al auditor tal como salen?",
        a: "Los PDF tienen formato de presentación profesional con el encabezado de la empresa; son el paquete de cierre que entregas a terceros o anexas a la revisión.",
      },
    ],
    imageLabel: "Captura de los estados financieros",
    closing:
      "El paquete de cierre completo —cuatro estados, libros y soportes— emitido desde la misma contabilidad que llevas todo el año. Pide la demo y genera los estados de un período de prueba.",
  },

  "nube-seguridad": {
    path: "/modulos/nube-seguridad",
    group: "Reportes y nube",
    title: "Sistema Contable en la Nube y Seguridad de Datos | Cuadre",
    h1: "En la nube, seguro y sin depender de una sola PC",
    description:
      "Sistema contable 100% en la nube: empresas ilimitadas, respaldos diarios, SSL, auditoría y acceso 24/7 desde el navegador. Ideal para contadores en Venezuela.",
    icon: ICONS.nube,
    intro: [
      "Los sistemas de escritorio amarran el despacho a una computadora: si se daña, se pierde la información o se paga un servidor Windows y escritorio remoto para que dos personas entren a la vez. Cuadre corre 100% en la nube con hosting de alta disponibilidad, certificado SSL y respaldos automáticos diarios de la base de datos PostgreSQL.",
      "Dentro de tu cuenta manejas empresas y usuarios ilimitados sin recargos: mientras otros sistemas cobran por cada RIF o por cada usuario conectado, en Cuadre tu equipo contable completo trabaja sobre todas tus empresas cliente con la misma mensualidad. Cada acción sensible queda en la bitácora de auditoría: quién creó, quién publicó, quién reversó.",
      "Los parámetros fiscales y de nómina se administran centralizados con vigencias, y cualquier cambio normativo del SENIAT se aplica directo en la nube, sin visitas técnicas ni reinstalaciones. La administración de la cartera completa se ve desde el panel de control multiempresa.",
    ],
    problems: [
      {
        pain: "La contabilidad de tus clientes vive en la PC de la oficina",
        solution:
          "Todo vive en la nube con respaldos automáticos diarios: si la computadora se daña o la luz se fue, entras desde cualquier navegador y sigues trabajando.",
      },
      {
        pain: "El sistema actual cobra por cada RIF o por cada usuario conectado",
        solution:
          "Empresas y usuarios ilimitados dentro de tu cuenta con la misma mensualidad: agregar un cliente o un asistente no cuesta extra.",
      },
      {
        pain: "No sabes quién borró o modificó un registro en el sistema",
        solution:
          "La bitácora de auditoría registra las acciones por usuario y es exportable a PDF: cada cambio tiene autor y fecha.",
      },
    ],
    features: [
      {
        title: "Empresas ilimitadas",
        text: "Todos los RIF que manejes dentro de tu cuenta, con aislamiento total de datos por empresa y panel de control multiempresa.",
      },
      {
        title: "Usuarios ilimitados",
        text: "Tu equipo contable completo trabajando en paralelo, con roles y bitácora de auditoría de acciones.",
      },
      {
        title: "Respaldos diarios automáticos",
        text: "Copia de seguridad diaria de la base de datos: si la PC de la oficina se daña, tus registros siguen intactos.",
      },
      {
        title: "Acceso 24/7 desde cualquier dispositivo",
        text: "PC, laptop, tablet o teléfono, desde cualquier ciudad o país, solo con el navegador.",
      },
      {
        title: "Seguridad SSL y control de acceso",
        text: "Conexión encriptada, sesiones protegidas y paneles de administración protegidos por clave maestra.",
      },
      {
        title: "Parámetros con vigencias",
        text: "UT, alícuotas y parámetros de nómina administrados con vigencia, centralizados para toda tu cartera.",
      },
      {
        title: "Actualizaciones incluidas",
        text: "Mejoras y cambios normativos del SENIAT se aplican en la nube sin pagar instalaciones ni visitas técnicas.",
      },
    ],
    faqs: [
      {
        q: "¿Qué pasa si se daña la computadora donde trabajo?",
        a: "Nada grave: la información vive en la nube con respaldos automáticos diarios. Entras desde cualquier otro dispositivo con tu usuario y sigues trabajando donde quedaste.",
      },
      {
        q: "¿Cuántas empresas y usuarios puedo tener?",
        a: "Ilimitadas dentro de tu cuenta: todos los RIF de tu cartera y todo tu equipo contable, con datos aislados por empresa y la misma mensualidad.",
      },
      {
        q: "¿Cómo sé que mi información está segura?",
        a: "Conexión encriptada SSL, sesiones protegidas, bitácora de auditoría por usuario y respaldos diarios de la base de datos PostgreSQL.",
      },
    ],
    imageLabel: "Captura del dashboard multiempresa",
    closing:
      "Trabaja desde donde estés y comparte el acceso con tu equipo. La información de tus clientes, respaldada todos los días y auditable en cualquier momento.",
  },
};
