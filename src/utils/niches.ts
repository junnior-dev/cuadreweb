export interface NicheProblem {
  pain: string;
  solution: string;
}

export interface NicheFaq {
  q: string;
  a: string;
}

export interface NichePage {
  slug: string;
  name: string;
  badge: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  problems: NicheProblem[];
  modules: { slug: string; why: string }[];
  faqs: NicheFaq[];
}

export const nichePages: Record<string, NichePage> = {
  "despachos-contables": {
    slug: "despachos-contables",
    name: "Despachos y Contadores",
    badge: "Para firmas y contadores independientes",
    title: "Sistema Contable para Despachos Contables en Venezuela | Cuadre",
    description:
      "Lleva empresas y usuarios ilimitados con una sola mensualidad. Contabilidad VEN-NIF, SENIAT, tasa BCV automática, nómina LOTTT y bitácora para tu equipo.",
    h1: "Sistema contable para despachos y contadores independientes en Venezuela",
    lead: "Olvídate de pagar licencias por cada RIF o por cada PC de tu oficina. En Cuadre administras toda tu cartera de clientes desde una sola cuenta en la nube.",
    problems: [
      {
        pain: "Otros sistemas cobran por cada empresa o usuario adicional",
        solution:
          "En Cuadre pagas una sola mensualidad con empresas y usuarios ilimitados: agregas nuevos clientes sin recargos ni llaves físicas.",
      },
      {
        pain: "Auxiliares sobrescribiendo asientos o períodos ya declarados",
        solution:
          "Controlas roles y permisos por usuario, cierras períodos contables y auditas cada cambio en la bitácora del sistema.",
      },
      {
        pain: "Horas perdidas transcribiendo facturas desde Excel",
        solution:
          "Importa asientos y nóminas desde plantillas Excel/CSV con previsualización (Dry-Run) y validación estricta de partida doble.",
      },
      {
        pain: "Dependencia de la computadora principal de la oficina",
        solution:
          "Trabaja desde tu casa, oficina o visitando clientes desde cualquier navegador, con respaldos diarios automáticos en PostgreSQL.",
      },
    ],
    modules: [
      {
        slug: "contabilidad-general",
        why: "Plan de cuentas VEN-NIF PYME automático, períodos y reversos en 1 clic.",
      },
      {
        slug: "tributario-seniat",
        why: "IVA Forma 30, TXT de 13 columnas, XML + Planilla ARC e IGTF 3%.",
      },
      {
        slug: "libros-reportes",
        why: "Diario, Mayor Analítico, Compras y Ventas en PDF listos para entregar.",
      },
      {
        slug: "nube-seguridad",
        why: "Empresas ilimitadas, roles por auxiliar y respaldos diarios automáticos.",
      },
    ],
    faqs: [
      {
        q: "¿De verdad puedo llevar todas mis empresas clientes con un solo plan?",
        a: "Sí. El Plan Nube de Cuadre ($75/mes o $750/año en Bs a tasa BCV) incluye empresas y usuarios ilimitados, sin recargos por RIF ni por computadora.",
      },
      {
        q: "¿Puedo dar acceso a mis auxiliares contables sin que borren cierres?",
        a: "Sí. Cada usuario tiene su rol y permisos, los períodos cerrados quedan protegidos y la bitácora registra quién creó o modificó cada asiento.",
      },
      {
        q: "¿Cómo paso la contabilidad de mis clientes si hoy la llevo en Excel u otro sistema?",
        a: "Exportas tus datos a plantilla Excel/CSV y los subes con el importador Dry-Run de Cuadre, que valida la partida doble antes de confirmar.",
      },
    ],
  },
  "comercios-farmacias": {
    slug: "comercios-farmacias",
    name: "Comercios, Farmacias y Tiendas",
    badge: "Para comercios y contribuyentes especiales",
    title: "Sistema Contable para Comercios y Farmacias en Venezuela",
    description:
      "Registra tus ventas y compras a tasa BCV del día, calcula IGTF 3%, retenciones de IVA (75%/100%) y genera tus Libros Fiscales SENIAT al instante.",
    h1: "Contabilidad e impuestos al día para comercios, farmacias y tiendas",
    lead: "Carga tus facturas diarias sin enredos: Cuadre aplica la tasa BCV oficial, calcula el IGTF 3% y cuadra tus libros de compras, ventas y retenciones en automático.",
    problems: [
      {
        pain: "Errores en libros de ventas y compras por cambios diarios de la tasa BCV",
        solution:
          "Sincronización automática de la tasa oficial BCV del día en cada factura, retención y asiento contable en Bs, USD o EUR.",
      },
      {
        pain: "Cálculo manual del IGTF 3% y retenciones de IVA 75% / 100%",
        solution:
          "Cuadre determina el IGTF 3% y genera el archivo TXT de retenciones de 13 columnas listo para subir al portal del SENIAT.",
      },
      {
        pain: "Cuentas por cobrar y facturas de proveedores desordenadas",
        solution:
          "Control de cobranzas y antigüedad de saldos por cliente o proveedor con estados de cuenta descargables en PDF.",
      },
      {
        pain: "Multas por declaraciones tardías o diferencias en Forma 30",
        solution:
          "Tu declaración de IVA (Forma 30) se arma directamente con las facturas cargadas durante la quincena o el mes.",
      },
    ],
    modules: [
      {
        slug: "facturacion-pagos",
        why: "Carga rápida modo despacho, validación de RIF y control de cobranzas.",
      },
      {
        slug: "tasas-bcv-multimoneda",
        why: "Tasa BCV automática e historial documentado en Bs, USD y EUR.",
      },
      {
        slug: "retenciones",
        why: "Comprobantes y TXT de 13 columnas (75% y 100%) listos para el SENIAT.",
      },
      {
        slug: "igtf",
        why: "Cálculo y preparación del IGTF 3% integrado con tu contabilidad.",
      },
    ],
    faqs: [
      {
        q: "¿Sirve para contribuyentes especiales que declaran quincenal?",
        a: "Sí. Genera el TXT de retenciones de IVA de 13 columnas, la Forma 30, el IGTF 3% y las retenciones de ISLR en XML + Planilla ARC.",
      },
      {
        q: "¿Cómo maneja los cobros en bolívares y divisas?",
        a: "Trabaja en Bs, USD y EUR aplicando la tasa oficial BCV del día automáticamente, con registro de diferencia cambiaria e IGTF 3%.",
      },
      {
        q: "¿Mi administrador de tienda y mi contador externo pueden entrar al mismo tiempo?",
        a: "Sí. Ambos acceden en la nube con usuarios separados y permisos controlados sin costo adicional.",
      },
    ],
  },
  clinicas: {
    slug: "clinicas",
    name: "Clínicas y Centros de Salud",
    badge: "Para clínicas, laboratorios y consultorios",
    title: "Contabilidad y Nómina para Clínicas en Venezuela | Cuadre",
    description:
      "Automatiza la nómina LOTTT de personal médico y administrativo, retenciones de ISLR por honorarios (Decreto 1.808), IVA y estados financieros VEN-NIF.",
    h1: "Contabilidad, retenciones ISLR y nómina para clínicas y centros de salud",
    lead: "Centraliza la nómina de tu personal, las retenciones de honorarios médicos (Decreto 1.808), los impuestos municipales y tus estados financieros en un solo sistema.",
    problems: [
      {
        pain: "Cálculo complejo de nómina, guardias, vacaciones, IVSS, FAOV y LOPCYMAT",
        solution:
          "El módulo de Nómina Venezuela aplica LOTTT, IVSS, paro forzoso, FAOV, INCES, LOPCYMAT, LPPSS y genera el TXT bancario con asientos automáticos.",
      },
      {
        pain: "Retenciones de ISLR a médicos, especialistas y proveedores cada mes",
        solution:
          "Emite comprobantes, XML de retenciones de ISLR y Planilla ARC anual según el Decreto 1.808 sin planillas manuales.",
      },
      {
        pain: "Facturación de servicios exentos y gravados en libros fiscales",
        solution:
          "Separa operaciones exentas y gravadas en los Libros de Compras y Ventas y en la Forma 30 de IVA a tasa BCV.",
      },
      {
        pain: "Estados financieros atrasados para socios o juntas directivas",
        solution:
          "Balance General, Estado de Resultados, Flujo de Efectivo y Patrimonio en PDF generados desde los mismos asientos.",
      },
    ],
    modules: [
      {
        slug: "nomina",
        why: "Nómina quincenal/mensual LOTTT, prestaciones art. 142 y TXT bancario.",
      },
      {
        slug: "declaracion-islr",
        why: "Retenciones ISLR en XML + Planilla ARC (Decreto 1.808) para honorarios y empleados.",
      },
      {
        slug: "estados-financieros",
        why: "Estados financieros VEN-NIF completos listos para junta directiva.",
      },
      {
        slug: "impuestos-municipales",
        why: "Control de ISAE y patentes municipales integrados a la contabilidad.",
      },
    ],
    faqs: [
      {
        q: "¿Cuadre calcula las retenciones de ISLR a médicos y proveedores?",
        a: "Sí. Genera las retenciones de ISLR en XML + Planilla ARC conforme al Decreto 1.808, además de las retenciones a empleados desde la nómina.",
      },
      {
        q: "¿La nómina incluye garantía de prestaciones sociales (art. 142 LOTTT)?",
        a: "Sí. Calcula prestaciones sociales según el art. 142, vacaciones, utilidades, bono de fin de año, liquidaciones y todos los aportes parafiscales.",
      },
      {
        q: "¿Cuánto tiempo toma activar la cuenta para una clínica?",
        a: "El demo en vivo es inmediato y, al validar tu pago en bolívares a tasa BCV, configuramos tu cuenta definitiva el mismo día con capacitación inicial.",
      },
    ],
  },
  constructoras: {
    slug: "constructoras",
    name: "Constructoras e Ingeniería",
    badge: "Para constructoras, obras y contratistas",
    title: "Sistema Contable para Constructoras en Venezuela | Cuadre",
    description:
      "Contabilidad multimoneda Bs/USD/EUR con diferencial cambiario, ajuste por inflación NIC 29, nómina de obra, retenciones SENIAT y estados financieros para licitaciones.",
    h1: "Contabilidad multimoneda, NIC 29 y nómina para constructoras en Venezuela",
    lead: "Presenta estados financieros reexpresados bajo NIC 29 para bancos y licitaciones, controla nóminas y maneja pagos en bolívares y divisas con diferencial cambiario exacto.",
    problems: [
      {
        pain: "Estados financieros desactualizados al presentarse ante bancos o entes",
        solution:
          "Ajuste por Inflación NIC 29 y depreciación de activos fijos con asiento automático, reverso controlado y soporte en PDF.",
      },
      {
        pain: "Diferencial cambiario entre presupuestos en USD y pagos en bolívares",
        solution:
          "Multimoneda nativa (Bs, USD y EUR) con tasa BCV automática, historial de tasas y cálculo documentado de diferencia en cambio.",
      },
      {
        pain: "Nómina de personal administrativo y obrero con liquidaciones frecuentes",
        solution:
          "Corridas quincenales o mensuales según LOTTT con liquidaciones, vacaciones, utilidades, recibos de pago y TXT bancario.",
      },
      {
        pain: "Control de retenciones IVA/ISLR a subcontratistas y proveedores",
        solution:
          "TXT de 13 columnas para retenciones de IVA y XML + Planilla ARC para ISLR listos para declarar en el SENIAT.",
      },
    ],
    modules: [
      {
        slug: "ajuste-inflacion",
        why: "Reexpresión NIC 29 y depreciación de maquinaria/activos con respaldo PDF.",
      },
      {
        slug: "tasas-bcv-multimoneda",
        why: "Control exacto en Bs, USD y EUR con diferencial cambiario documentado.",
      },
      {
        slug: "estados-financieros",
        why: "Estados financieros VEN-NIF listos para licitaciones, bancos y auditorías.",
      },
      {
        slug: "nomina",
        why: "Liquidaciones, prestaciones LOTTT art. 142 y aportes parafiscales al día.",
      },
    ],
    faqs: [
      {
        q: "¿Cuadre genera los estados financieros ajustados por inflación (NIC 29)?",
        a: "Sí. El módulo de Ajuste por Inflación aplica NIC 29 y depreciación de activos fijos con asiento automático y soporte en PDF.",
      },
      {
        q: "¿Puedo manejar varias obras o empresas relacionadas en la misma cuenta?",
        a: "Sí. Tu suscripción incluye empresas y usuarios ilimitados, ideal para grupos constructores o consorcios.",
      },
      {
        q: "¿Cómo se controla el diferencial cambiario?",
        a: "Registras operaciones en Bs, USD o EUR con la tasa BCV sincronizada automáticamente (o tasa manual) y el sistema calcula la diferencia cambiaria.",
      },
    ],
  },
  restaurantes: {
    slug: "restaurantes",
    name: "Restaurantes y Cafés",
    badge: "Para restaurantes, cafés y panaderías",
    title: "Sistema Contable para Restaurantes en Venezuela",
    description:
      "Ordena la contabilidad de tu restaurante en Venezuela: ventas en divisas con IGTF, tasa BCV automática, libros SENIAT, nómina LOTTT y estados financieros mensuales.",
    h1: "Sistema contable para restaurantes y cafés en Venezuela",
    lead: "Tu caja trabaja en divisas y tu contabilidad tiene que cuadrar en bolívares. Cuadre sincroniza la tasa BCV, calcula el IGTF de tus ventas en divisas y deja tus libros del SENIAT listos cada mes.",
    problems: [
      {
        pain: "Ventas en divisas sin reflejo claro en bolívares",
        solution:
          "Registra tus operaciones multimoneda con tasa BCV sincronizada automáticamente: cada venta queda contabilizada en Bs sin cálculos manuales.",
      },
      {
        pain: "El IGTF de las ventas con divisas se pierde o se calcula mal",
        solution:
          "El sistema calcula y contabiliza el IGTF 3% de las operaciones sujetas, con su cuenta y comprobante listos para tu declaración.",
      },
      {
        pain: "Insumos comprados a proveedores sin RIF o sin factura válida",
        solution:
          "Al cargar tus compras, el sistema valida el RIF y los requisitos fiscales para que no pierdas crédito fiscal.",
      },
      {
        pain: "Nómina de cocineros, mesoneros y administrativos con rotación",
        solution:
          "La nómina calcula según la LOTTT: prestaciones art. 142, vacaciones, utilidades y liquidaciones sin planillas manuales.",
      },
    ],
    modules: [
      {
        slug: "facturacion-pagos",
        why: "Carga tus operaciones con validez fiscal y controla tus cobros en Bs y divisas.",
      },
      {
        slug: "igtf",
        why: "Calcula y contabiliza el IGTF 3% de las operaciones en divisas automáticamente.",
      },
      {
        slug: "tasas-bcv-multimoneda",
        why: "Tasa BCV sincronizada a diario para que tu contabilidad multimoneda cuadre sola.",
      },
      {
        slug: "tributario-seniat",
        why: "Libros de compras y ventas y tus declaraciones listas cada período.",
      },
      {
        slug: "nomina",
        why: "Todo el personal del restaurante bajo la LOTTT, calculado sin planillas.",
      },
    ],
    faqs: [
      {
        q: "¿Cuadre reemplaza al punto de venta de mi restaurante?",
        a: "No: Cuadre es la parte contable y tributaria. Procesas tus ventas en tu POS y llevas el registro contable, fiscal y de nómina en Cuadre.",
      },
      {
        q: "¿Sirve si solo tengo un local pequeño?",
        a: "Sí. Los restaurantes pequeños son los que más sufren con Excel; con una sola empresa registrada arrancas en minutos.",
      },
      {
        q: "¿Puedo llevar los registros diarios sin ser contador?",
        a: "Sí: cargar ventas y compras es muy simple y el cierre y las declaraciones quedan listos para tu contador o nuestro soporte.",
      },
    ],
  },
  "profesionales-independientes": {
    slug: "profesionales-independientes",
    name: "Profesionales Independientes",
    badge: "Para médicos, abogados, ingenieros y consultores",
    title: "Sistema Contable para Profesionales Independientes en Venezuela",
    description:
      "Contabilidad en la nube para el libre ejercicio en Venezuela: honorarios en Bs y divisas, IGTF, retenciones ISLR de tus clientes y declaración ordenada.",
    h1: "Sistema contable para profesionales independientes en Venezuela",
    lead: "Ejercer por libre no te libra de la contabilidad. Cuadre ordena tus honorarios, las retenciones ISLR que te aplican tus clientes, tu declaración y tus gastos, desde cualquier navegador.",
    problems: [
      {
        pain: "Honorarios cobrados en divisas y anotados en un cuaderno o Excel",
        solution:
          "Registra cada honorario multimoneda con tasa BCV automática: tu ingreso real en Bs queda contabilizado desde el día uno.",
      },
      {
        pain: "No sabes cuánto te retuvieron tus clientes para tu declaración anual",
        solution:
          "Gestiona las retenciones de ISLR que te practican: cada comprobante queda registrado y listo para tu declaración.",
      },
      {
        pain: "Gastos deducibles perdidos en recibos sin orden",
        solution:
          "Carga tus gastos con validación de factura fiscal y RIF del proveedor para respaldar tus deducciones ante el SENIAT.",
      },
      {
        pain: "Contratas asistente o personal y la nómina te complica el mes",
        solution:
          "Cuando contrates, la nómina LOTTT calcula prestaciones y obligaciones parafiscales automáticamente.",
      },
    ],
    modules: [
      {
        slug: "declaracion-islr",
        why: "Tu declaración de ISLR con las retenciones y deducciones ordenadas.",
      },
      {
        slug: "retenciones",
        why: "Controla las retenciones de ISLR que te practican o que aplicas a proveedores.",
      },
      {
        slug: "tasas-bcv-multimoneda",
        why: "Honorarios en divisas contabilizados en Bs con tasa oficial diaria.",
      },
      {
        slug: "estados-financieros",
        why: "Conoce cuánto gana realmente tu práctica cada mes, en PDF.",
      },
      {
        slug: "contabilidad-general",
        why: "Libros y asientos bajo VEN-NIF sin complicaciones técnicas.",
      },
    ],
    faqs: [
      {
        q: "¿Sirve para un médico o consultor que trabaja en varias clínicas?",
        a: "Sí: registras cada fuente de ingreso y la contabilidad consolidada queda lista para tu declaración de ISLR.",
      },
      {
        q: "¿Cuadre prepara los cálculos para presentar ante el SENIAT?",
        a: "Sí. Prepara los cálculos, libros y planillas para que tú o tu contador presenten en el portal del SENIAT.",
      },
      {
        q: "¿Vale la pena si tengo pocos movimientos al mes?",
        a: "Justamente ahí evita el caos de fin de año: ordenar pocos movimientos toma minutos al mes en vez de semanas en diciembre.",
      },
    ],
  },
  condominios: {
    slug: "condominios",
    name: "Condominios y Propiedades",
    badge: "Para administradores de condominios",
    title: "Sistema Contable para Condominios en Venezuela",
    description:
      "Lleva la contabilidad de cada condominio en Venezuela: gastos comunes en Bs y divisas, tasa BCV, estados de cuenta de proveedores y libros al día.",
    h1: "Sistema contable para administradores de condominios en Venezuela",
    lead: "Cada edificio es una contabilidad completa: ingresos, gastos comunes, proveedores y reportes. Con Cuadre administras todos tus condominios desde una sola cuenta con empresas ilimitadas.",
    problems: [
      {
        pain: "Un Excel distinto por edificio y saldos que nunca cuadran",
        solution:
          "Cada condominio es una empresa dentro de tu cuenta: plan de cuentas propio, movimientos separados y todos los edificios en un solo lugar.",
      },
      {
        pain: "Gastos e ingresos en Bs y divisas con tasa cambiante",
        solution:
          "La tasa BCV se sincroniza a diario y cada operación en divisas queda valorada correctamente en la contabilidad del edificio.",
      },
      {
        pain: "Reportes mensuales para asambleas y juntas hechos a mano",
        solution:
          "Genera balances, estados financieros y reportes de proveedores en PDF con el respaldo de la contabilidad real.",
      },
      {
        pain: "Cambio de junta o administrador y pérdida del historial",
        solution:
          "Bitácora, períodos cerrados y respaldos diarios: el historial del condominio permanece intacto.",
      },
    ],
    modules: [
      {
        slug: "contabilidad-general",
        why: "Una contabilidad completa por cada edificio, bajo VEN-NIF.",
      },
      {
        slug: "libros-reportes",
        why: "Reportes contables y estados de cuenta de proveedores en PDF para juntas.",
      },
      {
        slug: "estados-financieros",
        why: "Estados financieros mensuales de cada condominio listos para presentar.",
      },
      {
        slug: "tasas-bcv-multimoneda",
        why: "Operaciones en multimoneda valoradas con la tasa oficial BCV.",
      },
      {
        slug: "nube-seguridad",
        why: "Todos tus edificios respaldados a diario y accesibles desde donde estés.",
      },
    ],
    faqs: [
      {
        q: "¿Puedo administrar varios edificios con una sola cuenta?",
        a: "Sí: cada condominio es una empresa independiente dentro de tu cuenta, con empresas ilimitadas incluidas en la mensualidad.",
      },
      {
        q: "¿Puedo compartir reportes con la junta de condominio?",
        a: "Sí. Exportas balances, estados financieros y reportes en PDF listos para enviar a la junta o presentar en asamblea.",
      },
      {
        q: "¿Qué pasa si trabajan varias personas en la administradora?",
        a: "Incluyes usuarios ilimitados con roles, permisos y bitácora de auditoría para saber quién registró cada movimiento.",
      },
    ],
  },
};
