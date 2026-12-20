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
  "facturacion-pagos": {
    image: "/assets/cargarapida.png",
    imageAlt:
      "Carga Rápida de Facturas de Terceros: lote de facturas con fecha, RIF, número de factura y control, validado antes de contabilizar",
  },
  "declaracion-iva": {
    image: "/assets/declaracioniva.png",
    imageAlt:
      "Declaración de IVA (Forma 30): casillas calculadas, entero quincenal de retenciones y planilla oficial lista para el portal SENIAT",
  },
};
