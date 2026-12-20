// ==========================================================================
// CAPTURAS REALES DEL SISTEMA por página de módulo.
// Se mantienen aparte de modules-content.ts para poder actualizarlas sin
// editar el catálogo completo de módulos. La página de módulo las usa así:
//   src={captura?.image ?? page.image}
// Si un módulo no está aquí, la página muestra su espacio reservado.
// ==========================================================================
export const capturasModulo: Record<
  string,
  { image: string; imageAlt: string }
> = {
  "contabilidad-general": {
    image: "/assets/contabilidad-general.png",
    imageAlt:
      "Contabilidad general: asientos con partida doble, plan de cuentas y períodos fiscales",
  },
  "facturacion-pagos": {
    image: "/assets/cargarapida.png",
    imageAlt:
      "Carga Rápida de Facturas de Terceros: lote de facturas con fecha, RIF, número de factura y control, validado antes de contabilizar",
  },
  "tasas-bcv-multimoneda": {
    image: "/assets/tasas-bcv-multimoneda.png",
    imageAlt:
      "Tasas BCV y operaciones multimoneda en bolívares, USD y EUR",
  },
  "ajuste-inflacion": {
    image: "/assets/ajuste-inflacion.png",
    imageAlt:
      "Ajuste por inflación NIC 29 y cálculo de resultados monetarios",
  },
  "tributario-seniat": {
    image: "/assets/tributario-seniat.png",
    imageAlt:
      "Módulo tributario SENIAT con declaraciones fiscales y formatos oficiales",
  },
  "declaracion-iva": {
    image: "/assets/declaracioniva.png",
    imageAlt:
      "Declaración de IVA (Forma 30): casillas calculadas, entero quincenal de retenciones y planilla oficial lista para el portal SENIAT",
  },
  retenciones: {
    image: "/assets/retenciones-iva-islr.png",
    imageAlt:
      "Retenciones de IVA e ISLR con comprobantes, TXT oficial y XML ARC",
  },
  "declaracion-islr": {
    image: "/assets/declaracion-islr.png",
    imageAlt:
      "Declaración de ISLR y papeles de trabajo DPJ 99026",
  },
  igtf: {
    image: "/assets/igtf.png",
    imageAlt:
      "Declaración IGTF del 3% sobre pagos y cobros en divisas",
  },
  "impuestos-municipales": {
    image: "/assets/impuestos-municipales.png",
    imageAlt:
      "Impuestos municipales e ISAE determinados por municipio",
  },
  nomina: {
    image: "/assets/nomina.png",
    imageAlt:
      "Nómina venezolana con cálculos legales, recibos y TXT bancario",
  },
  "libros-reportes": {
    image: "/assets/libros-reportes.png",
    imageAlt:
      "Libros contables, fiscales y reportes de auditoría",
  },
  "estados-financieros": {
    image: "/assets/estados-financieros.png",
    imageAlt:
      "Estados financieros bajo VEN-NIF y reportes comparativos",
  },
  "nube-seguridad": {
    image: "/assets/nube-seguridad.png",
    imageAlt:
      "Cuadre en la nube con empresas, usuarios, respaldos y auditoría",
  },
};
