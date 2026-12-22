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
    title: "Sistema Contable para Comercios, Farmacias y Tiendas en Venezuela | Cuadre",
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
};
