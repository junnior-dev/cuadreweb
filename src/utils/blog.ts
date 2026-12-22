// ==========================================================================
// BLOG — Guías para contadores en Venezuela
// Para añadir un artículo: agrega un objeto al arreglo `posts`, y agrega su
// URL (/blog/<slug>/) a public/sitemap.xml. Nada más.
//
// Criterio editorial: contenido práctico y duradero. NO se citan alícuotas,
// fechas de vencimiento ni montos, porque la normativa tributaria venezolana
// cambia con frecuencia; se explica el método y se remite a la norma vigente.
// ==========================================================================

import { SITE } from "./site";

export interface BlogSection {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Bloque HTML opcional (enlaces internos, tablas). Contenido controlado del repo. */
  html?: string;
}

export interface BlogPost {
  slug: string;
  /** Título para <title> (la marca "| Cuadre" se agrega sola) */
  title: string;
  h1: string;
  description: string;
  /** Fechas ISO (YYYY-MM-DD) */
  published: string;
  updated: string;
  minutes: number;
  /** Autor visible y en JSON-LD (por defecto "Equipo Cuadre") */
  author?: string;
  /** Etiquetas temáticas del artículo */
  tags?: string[];
  intro: string;
  sections: BlogSection[];
  /** Módulo relacionado: se enlaza dentro del artículo */
  moduleSlug: string;
  moduleLabel: string;
  closing: string;
  /** Slugs de artículos relacionados: se priorizan en "Sigue leyendo" */
  related?: string[];
}

export const BLOG_DISCLAIMER =
  "Contenido informativo y de carácter general: no constituye asesoría legal ni tributaria. La normativa venezolana cambia con frecuencia, así que verifica siempre la norma vigente y el criterio de tu cliente antes de aplicarla.";

export const posts: BlogPost[] = [
  {
    slug: "checklist-cierre-contable-mensual-venezuela",
    title: "Checklist de cierre contable mensual en Venezuela",
    h1: "Checklist de cierre contable mensual para contadores en Venezuela",
    description:
      "Guía para cerrar el mes contable de tus clientes en Venezuela: conciliaciones, tasa BCV, libros fiscales, retenciones, nómina y estados financieros.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 5,
    intro:
      "Cerrar el mes de un cliente puede tomar horas o semanas, y casi siempre la diferencia no está en la dificultad contable sino en el orden. Esta lista te sirve como guía para que ningún cierre dependa de la memoria ni de cuántas planillas tengas abiertas.",
    sections: [
      {
        h2: "1. Antes de registrar: reúne y concilia",
        paragraphs: [
          "Un cierre limpio empieza con información completa. Pide a tu cliente los cortes del mes y concilia antes de contabilizar, no después.",
        ],
        bullets: [
          "Estados de cuenta bancarios de todas las cuentas, en bolívares y en divisas.",
          "Facturas de ventas emitidas y facturas de compras recibidas, con sus notas de crédito y débito.",
          "Comprobantes de retenciones practicadas y sufridas.",
          "Movimientos de caja y cuentas por cobrar y por pagar al corte.",
        ],
      },
      {
        h2: "2. Registra con la tasa correcta",
        paragraphs: [
          "En Venezuela casi todo cliente tiene operaciones en más de una moneda. Registra cada operación con la tasa oficial del BCV de su fecha y mantén un criterio fijo para fines de semana y feriados. Una tasa mal aplicada se arrastra a facturas, libros, retenciones y estados financieros.",
        ],
        html: `<p>Cómo tratar fines de semana, feriados y el diferencial cambiario está explicado en la guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/tasa-bcv-en-la-contabilidad-venezuela/">tasa BCV en la contabilidad</a>.</p>`,
      },
      {
        h2: "3. Cuadra los libros fiscales contra la contabilidad",
        paragraphs: [
          "Antes de preparar cualquier declaración, el Libro de Ventas y el Libro de Compras deben coincidir con los saldos contables de ventas, compras y crédito o débito fiscal. Las diferencias que se descubren después de declarar cuestan mucho más que las que se corrigen antes.",
        ],
        html: `<p>Si las diferencias aparecen en el <a class="font-bold text-primary underline underline-offset-4" href="/blog/validar-rif-seniat-libros-compras-ventas/">Libro de Compras y Ventas</a> o en las <a class="font-bold text-primary underline underline-offset-4" href="/blog/planilla-arc-xml-retenciones-islr-seniat/">retenciones de ISLR</a>, revisa esas guías antes de declarar. Y si estás evaluando con qué sistema cerrar el mes, compara en la guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/software-contable-venezuela-cuanto-cuesta-como-elegir/">software contable en Venezuela</a>.</p>`,
      },
      {
        h2: "4. Nómina, provisiones y ajustes",
        bullets: [
          "Contabiliza la nómina del mes con sus aportes y retenciones.",
          "Calcula las provisiones periódicas: vacaciones, utilidades, prestaciones sociales.",
          "Registra depreciaciones y amortizaciones.",
          "Revalúa las partidas monetarias en moneda extranjera al corte y registra el diferencial cambiario.",
        ],
      },
      {
        h2: "5. Revisión antes de firmar",
        paragraphs: [
          "Con el balance de comprobación en pantalla, busca saldos que no deberían estar ahí: cuentas puente que no quedaron en cero, saldos con signo contrario al natural, cuentas por cobrar muy antiguas o partidas sin soporte.",
        ],
      },
      {
        h2: "6. Cierra el período y respalda",
        paragraphs: [
          "Cuando los reportes estén aprobados, cierra el período para que nadie modifique asientos por accidente, emite los estados financieros y guarda una copia de respaldo. Si necesitas corregir algo después, hazlo con un contra-asiento documentado, no editando el original.",
        ],
      },
      {
        h2: "Por qué el cierre se alarga en Excel",
        paragraphs: [
          "Cuando cada cliente vive en su propio archivo, cada paso de esta lista se repite a mano: copiar la tasa, convertir monedas, cuadrar libros contra balances. Un sistema que concentre contabilidad, facturación, libros y nómina en una sola base de datos elimina el trabajo de reconciliar archivos entre sí, que es donde se van las horas.",
        ],
      },
    ],
    moduleSlug: "contabilidad-general",
    moduleLabel: "Contabilidad General",
    closing:
      "Guarda esta lista como plantilla y úsala con cada cliente: lo que se repite se puede automatizar.",
    related: [
      "validar-rif-seniat-libros-compras-ventas",
      "tasa-bcv-en-la-contabilidad-venezuela",
      "planilla-arc-xml-retenciones-islr-seniat",
    ],
  },
  {
    slug: "sistema-contable-nube-o-escritorio-venezuela",
    title: "Sistema contable: nube o escritorio en Venezuela",
    h1: "Sistema contable en la nube o de escritorio: cuál conviene a tu despacho en Venezuela",
    description:
      "Compara un sistema contable en la nube con uno de escritorio en Venezuela: acceso, respaldos, licencias, actualizaciones normativas, apagones e internet.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 5,
    intro:
      "Elegir un sistema contable es una decisión de varios años: tus clientes, tus archivos y tus horas quedan dentro de él. Estas son las diferencias reales entre un sistema en la nube y uno de escritorio, incluyendo los puntos en que el escritorio todavía tiene sentido.",
    sections: [
      {
        h2: "Acceso: una computadora o cualquier navegador",
        paragraphs: [
          "Un programa de escritorio vive en una máquina concreta, o en un servidor que tú administras. Si esa computadora falla, estás de viaje o tu cliente necesita una consulta, el acceso se complica. Un sistema en la nube se abre desde cualquier navegador, y tu equipo puede trabajar en paralelo sobre la misma información.",
        ],
      },
      {
        h2: "Respaldos: quién se hace responsable",
        paragraphs: [
          "En escritorio, el respaldo depende de que alguien lo haga: copias a un disco externo, a una memoria, a otra PC. Funciona hasta el día que se olvida o el disco falla. En la nube, los respaldos automáticos diarios son parte del servicio, y la pregunta correcta al elegir proveedor es dónde se guardan, cada cuánto y cómo se restauran.",
        ],
      },
      {
        h2: "Actualizaciones normativas",
        paragraphs: [
          "La normativa fiscal y laboral cambia: formatos de declaración, parámetros de nómina, criterios de retención. En un programa instalado, cada cambio exige una nueva versión que alguien debe descargar e instalar en cada equipo. En la nube, el proveedor actualiza una vez y todos los usuarios quedan al día. Pregunta siempre si las actualizaciones están incluidas en el precio.",
        ],
      },
      {
        h2: "Costos: licencias, servidores y empresas adicionales",
        paragraphs: [
          "Compara el costo total, no solo el precio de lista. Un sistema de escritorio puede sumar licencias por equipo, servidor, soporte técnico y cobros por cada empresa o RIF adicional. Antes de decidir, calcula cuántas empresas llevas hoy y cuántas llevarás en dos años.",
        ],
        html: `<p>Los modelos de cobro, los costos que suelen quedar ocultos y una metodología para comparar proveedores están en la guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/software-contable-venezuela-cuanto-cuesta-como-elegir/">software contable en Venezuela: cuánto cuesta y cómo elegir</a>.</p>`,
      },
      {
        h2: "Dónde el escritorio todavía tiene sentido",
        paragraphs: [
          "Si tu zona tiene internet muy inestable o cortes eléctricos frecuentes y no tienes respaldo de energía ni conexión alterna, depender de la nube tiene un riesgo real. Es una consideración válida: antes de decidir, evalúa tu conexión, un plan de datos móviles de respaldo y si el proveedor permite exportar tus datos para tenerlos también localmente.",
        ],
      },
      {
        h2: "Preguntas para hacerle a cualquier proveedor",
        bullets: [
          "¿Puedo exportar toda mi información si decido irme?",
          "¿Cada cuánto hacen respaldos y dónde se guardan?",
          "¿Las actualizaciones de normativa están incluidas?",
          "¿Cobran por cada empresa o por cada usuario?",
          "¿Hay una prueba o demo para evaluar el sistema con mis propios casos?",
        ],
      },
    ],
    moduleSlug: "nube-seguridad",
    moduleLabel: "Nube y Seguridad",
    closing:
      "La mejor prueba sigue siendo usar el sistema con un caso real tuyo antes de comprometerte.",
    related: [
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
      "checklist-cierre-contable-mensual-venezuela",
      "tasa-bcv-en-la-contabilidad-venezuela",
    ],
  },
  {
    slug: "tasa-bcv-en-la-contabilidad-venezuela",
    title: "Tasa BCV en la contabilidad: cómo evitar errores",
    h1: "Tasa BCV en la contabilidad: cómo registrar operaciones en bolívares y divisas sin errores",
    description:
      "Cómo aplicar la tasa oficial del BCV al registrar facturas, asientos y retenciones, y cómo tratar el diferencial cambiario al cierre del período.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 5,
    intro:
      "En la contabilidad venezolana la tasa de cambio no es un dato accesorio: toca facturas, libros fiscales, retenciones, nómina y estados financieros. Un error de tasa casi nunca se queda en un solo asiento. Aquí van los criterios básicos para trabajar con orden.",
    sections: [
      {
        h2: "Qué tasa usar y en qué fecha",
        paragraphs: [
          "El criterio general es registrar cada operación en moneda extranjera a la tasa oficial publicada por el Banco Central de Venezuela en la fecha de la operación. Lo importante es que la tasa y la fecha queden documentadas en cada registro: si un cliente o el SENIAT pregunta de dónde salió un monto, debes poder responder.",
        ],
      },
      {
        h2: "Fines de semana y feriados",
        paragraphs: [
          "Los días sin publicación necesitan una regla. Define cuál aplicarás (por ejemplo, la última tasa publicada) y úsala siempre igual con todos tus clientes. La consistencia pesa más que la regla elegida, porque evita diferencias entre facturas, libros y contabilidad.",
        ],
      },
      {
        h2: "Diferencial cambiario: al cobrar, al pagar y al cierre",
        paragraphs: [
          "Cuando una cuenta por cobrar o por pagar en divisas se liquida a una tasa distinta de la registrada, nace una diferencia cambiaria. Además, al cierre del período las partidas monetarias en moneda extranjera se actualizan a la tasa de cierre y la diferencia se refleja en resultados, según el criterio de la norma contable aplicable a tu cliente (NIC 21 y VEN-NIF). Revisa cómo la norma vigente trata cada caso.",
        ],
      },
      {
        h2: "Errores frecuentes",
        bullets: [
          "Teclear la tasa a mano y equivocar un dígito.",
          "Usar la tasa del día de registro y no la de la fecha de la operación.",
          "Mezclar criterios de fin de semana entre clientes.",
          "No guardar el historial de tasas que respalda los cálculos.",
          "Convertir a mano en una hoja de cálculo y pegar el resultado en el asiento.",
        ],
      },
      {
        h2: "Cómo reducir el riesgo",
        paragraphs: [
          "La forma más segura de evitar errores es que la tasa se aplique de forma automática en facturas, asientos y libros, con un historial que puedas imprimir como soporte. Así, la tasa deja de depender de que alguien la busque y la escriba cada día.",
        ],
        html: `<p>Esa lógica de una sola fuente de datos es la misma que evita descuadres en los <a class="font-bold text-primary underline underline-offset-4" href="/blog/validar-rif-seniat-libros-compras-ventas/">Libros de Compras y Ventas</a> y en el <a class="font-bold text-primary underline underline-offset-4" href="/blog/checklist-cierre-contable-mensual-venezuela/">cierre contable mensual</a>. Si además estás comparando sistemas, revisa la guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/software-contable-venezuela-cuanto-cuesta-como-elegir/">software contable en Venezuela</a>.</p>`,
      },
    ],
    moduleSlug: "tasas-bcv-multimoneda",
    moduleLabel: "Tasas BCV y Multimoneda",
    closing:
      "Una tasa bien documentada es la mejor defensa ante cualquier revisión.",
    related: [
      "checklist-cierre-contable-mensual-venezuela",
      "validar-rif-seniat-libros-compras-ventas",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
    ],
  },
  {
    slug: "ajuste-por-inflacion-nic-29-venezuela",
    title: "Ajuste por inflación NIC 29 en Venezuela: guía",
    h1: "Ajuste por inflación NIC 29 en Venezuela: qué es y cómo prepararte",
    description:
      "Qué es el ajuste por inflación (NIC 29 y BA VEN-NIF 2), qué partidas se reexpresan y cómo organizar el ajuste inicial y los posteriores en tu despacho.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 5,
    intro:
      "Cuando los precios cambian rápido, las cifras históricas de un balance dejan de reflejar la realidad. El ajuste por inflación corrige esa distorsión. Esta guía explica la idea general y cómo ordenar el trabajo; la aplicación concreta depende de la norma vigente y de cada cliente.",
    sections: [
      {
        h2: "Qué busca el ajuste por inflación",
        paragraphs: [
          "La NIC 29 plantea que los estados financieros de una entidad cuya moneda funcional pertenece a una economía hiperinflacionaria se expresen en la unidad de medida corriente al cierre. En Venezuela, el marco contable VEN-NIF cuenta con un boletín de aplicación específico (BA VEN-NIF 2) que desarrolla el reconocimiento de la inflación. Verifica siempre qué exige la versión vigente para el ejercicio de tu cliente.",
        ],
      },
      {
        h2: "Partidas monetarias y no monetarias",
        paragraphs: [
          "El punto de partida es clasificar el balance. Las partidas monetarias (efectivo, cuentas por cobrar y por pagar en moneda local) pierden poder adquisitivo y no se reexpresan, pero generan un resultado por su exposición a la inflación. Las no monetarias (inventarios, propiedades, equipos, capital) se reexpresan con un índice de precios.",
        ],
      },
      {
        h2: "Ajuste inicial y ajustes posteriores",
        paragraphs: [
          "El primer ajuste establece la base reexpresada de las partidas no monetarias. Los ajustes siguientes parten de esa base y se repiten con cada período. Como cada ajuste depende del anterior, un error en el inicial se arrastra a todos los demás, así que conviene documentarlo bien.",
        ],
      },
      {
        h2: "Qué necesitas para hacerlo bien",
        bullets: [
          "Un balance con las partidas correctamente clasificadas.",
          "La fecha de origen de cada partida no monetaria.",
          "Los índices de precios oficiales que exige la norma aplicable.",
          "Un registro claro del resultado por exposición a la inflación y su efecto en patrimonio.",
        ],
      },
      {
        h2: "Por qué hacerlo a mano es riesgoso",
        paragraphs: [
          "Reexpresar decenas de partidas con índices distintos, mes a mes y para varios clientes es un trabajo que se presta al error en una hoja de cálculo. Un sistema que lleve las fechas de origen y aplique los índices de forma ordenada hace el ajuste repetible y auditable.",
        ],
      },
    ],
    moduleSlug: "ajuste-inflacion",
    moduleLabel: "Ajuste por Inflación NIC 29",
    closing:
      "Antes de aplicar el ajuste a un cliente, confirma con la norma vigente si le corresponde y con qué criterio.",
    related: [
      "checklist-cierre-contable-mensual-venezuela",
      "tasa-bcv-en-la-contabilidad-venezuela",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
    ],
  },
  {
    slug: "nomina-venezuela-que-debe-calcular-tu-sistema",
    title: "Nómina en Venezuela: qué debe calcular tu sistema",
    h1: "Nómina en Venezuela: qué debe calcular tu sistema para cumplir la ley",
    description:
      "Lo que debe calcular un sistema de nómina en Venezuela: LOTTT, IVSS, FAOV, INCES, LOPCYMAT, prestaciones sociales, utilidades, vacaciones y liquidaciones.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 5,
    intro:
      "La nómina venezolana va mucho más allá del sueldo y el recibo de pago. Si llevas nómina de clientes, esta lista te ayuda a revisar si tu método actual realmente cubre todo lo que la ley exige.",
    sections: [
      {
        h2: "Remuneración y conceptos del período",
        paragraphs: [
          "Sueldo o salario base, bonos, comisiones, horas extras y demás conceptos, con periodicidad mensual, quincenal o semanal según el caso. Cada concepto debe poder clasificarse (si es o no salarial) porque de eso depende cómo se calculan las demás obligaciones.",
        ],
      },
      {
        h2: "Deducciones y aportes de seguridad social",
        paragraphs: [
          "Las cotizaciones al IVSS, paro forzoso y FAOV, y los aportes del patrono a esos organismos, además del INCES y la LOPCYMAT, tienen bases, porcentajes y topes que cambian con el tiempo. Un buen sistema los trata como parámetros editables, no como números fijos en una fórmula.",
        ],
      },
      {
        h2: "Retención de ISLR a empleados",
        paragraphs: [
          "Cuando aplica, la retención de impuesto sobre la renta a los trabajadores sigue el procedimiento del Decreto 1.808, que se estima y se ajusta durante el año. Comprueba que tu método la calcule y la deje soportada en el recibo.",
        ],
      },
      {
        h2: "Prestaciones sociales, vacaciones y utilidades",
        bullets: [
          "Garantía de prestaciones sociales y sus intereses, conforme a la LOTTT.",
          "Vacaciones y bono vacacional con su antigüedad correspondiente.",
          "Utilidades o bono de fin de año.",
          "Liquidación al terminar la relación de trabajo, con todos sus conceptos.",
        ],
        html: `<p>El detalle del depósito trimestral, los días adicionales por antigüedad y el cálculo retroactivo está en la guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/calcular-prestaciones-sociales-lottt-142-venezuela/">prestaciones sociales según el art. 142 de la LOTTT</a>.</p>`,
      },
      {
        h2: "Del cálculo a la contabilidad y al banco",
        paragraphs: [
          "La nómina solo está completa cuando genera recibos de pago, el archivo para pago masivo por banco y los asientos contables correspondientes. Cada traspaso manual entre esos pasos es una oportunidad de error y una hora perdida.",
        ],
      },
    ],
    moduleSlug: "nomina",
    moduleLabel: "Nómina Venezuela",
    closing:
      "Usa esta lista como control: si tu método actual no cubre alguno de estos puntos, ahí hay un riesgo.",
    related: [
      "calcular-prestaciones-sociales-lottt-142-venezuela",
      "checklist-cierre-contable-mensual-venezuela",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
    ],
  },
  {
    slug: "planilla-arc-xml-retenciones-islr-seniat",
    title: "Generar Planilla ARC y XML ISLR SENIAT | Cuadre",
    h1: "Cómo generar la Planilla ARC y el XML de retenciones de ISLR para el SENIAT sin errores",
    description:
      "Qué es la Planilla ARC (Decreto 1.808), qué datos exige el XML de retenciones de ISLR y cómo evitar los errores más comunes al armarlo en Excel.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["Retenciones ISLR", "Planilla ARC", "XML SENIAT", "Decreto 1.808", "ISLR Venezuela"],
    intro:
      "La Planilla ARC y el XML de retenciones de ISLR son el entregable que todo agente de retención debe tener listo al declarar. Cuando se arman a mano en Excel, el formato es tan estricto que un dígito fuera de lugar hace que el portal rechace el archivo. Esta guía repasa qué exige el SENIAT, dónde fallan las planillas hechas a mano y cómo generar el paquete completo sin errores.",
    sections: [
      {
        h2: "Qué es la Planilla ARC y qué papel juega el Decreto 1.808",
        paragraphs: [
          "El ISLR venezolano se recauda por adelantado a través de agentes de retención. El Decreto 1.808, reglamento de la Ley de Impuesto sobre la Renta en materia de retenciones, fija quién retiene, sobre qué conceptos y qué información debe reportar el agente al SENIAT en cada período.",
          "La Planilla ARC es el reporte de apoyo que relaciona las retenciones practicadas: agente, período, sujetos retenidos, conceptos, bases y montos retenidos. El XML es el archivo estructurado que se entrega al SENIAT y que alimenta la declaración. Ambos deben contar exactamente la misma historia: si el XML y la ARC no coinciden, el problema aparece tarde, cuando la declaración ya fue presentada.",
        ],
      },
      {
        h2: "Qué datos exige el XML de retenciones de ISLR",
        paragraphs: [
          "Aunque cada versión del formato puede ajustar detalles, la estructura siempre exige la misma información de fondo. Antes de abrir Excel, confirma que tienes estos datos completos y validados:",
        ],
        bullets: [
          "RIF del agente de retención y período declarado.",
          "Tipo de sujeto retenido: persona natural o jurídica, domiciliada o no en Venezuela.",
          "Concepto de la retención y código correspondiente según el Decreto 1.808.",
          "Base imponible, porcentaje aplicado y monto retenido por cada sujeto.",
          "Totales por concepto y total general del período, expresados en la moneda legal.",
          "Correlación con los comprobantes de retención entregados a cada proveedor.",
        ],
      },
      {
        h2: "Los errores más comunes al armar el XML en Excel",
        paragraphs: [
          "La mayoría de los rechazos del portal no vienen de un error contable sino de un problema de formato. Estos son los que más se repiten cuando la planilla se construye a mano:",
        ],
        bullets: [
          "RIF con letra equivocada o dígito verificador mal copiado.",
          "Montos con separadores de miles, comas decimales o celdas de texto que rompen la estructura.",
          "Conceptos repetidos o con códigos que no corresponden al tipo de sujeto retenido.",
          "Totales que no cuadran con el detalle por una fila oculta o una fórmula rota.",
          "Retenciones en divisas convertidas con tasas distintas a la fecha de la operación.",
          "Razón social escrita de forma distinta a como aparece en la factura.",
          "Período mal asignado en retenciones registradas a destiempo.",
        ],
      },
      {
        h2: "Cómo revisar el XML y la ARC antes de declarar",
        paragraphs: [
          "Antes de cargar cualquier archivo al portal, haz una revisión cruzada de tres vías: comprobantes de retención, XML y declaración. Si los tres totales coinciden y cada RIF es válido, la probabilidad de rechazo baja drásticamente.",
        ],
        bullets: [
          "Valida el RIF de cada sujeto retenido con su dígito verificador.",
          "Cuadra el total retenido del XML contra el libro de compras y contra el asiento contable.",
          "Confirma que las retenciones anuladas o corregidas no queden dentro del XML.",
          "Guarda una copia del XML, la ARC y los comprobantes en el expediente del cliente.",
        ],
        html: `<p>La retención también debe cuadrar con el asiento contable y con el cierre del período. Revisa el flujo completo en el <a class="font-bold text-primary underline underline-offset-4" href="/blog/checklist-cierre-contable-mensual-venezuela/">checklist de cierre contable mensual</a>.</p>`,
      },
      {
        h2: "Cómo automatizar la Planilla ARC y el XML en minutos",
        html: `<p>Hacer esto en Excel significa reconstruir el archivo cada período y revisar cientos de filas a mano. En Cuadre registras cada retención una sola vez, vinculada a su factura y a su asiento, y el sistema calcula el ISLR según el <strong>Decreto 1.808</strong> por tipo de persona y concepto. Al cerrar el período descargas el <a class="font-bold text-primary underline underline-offset-4" href="/modulos/retenciones/">XML oficial y la Planilla ARC individual y consolidada</a>, junto con el TXT de 13 columnas de IVA, desde un mismo módulo.</p>
<p>Si quieres ver cómo se conecta con el resto del cumplimiento, revisa el módulo de <a class="font-bold text-primary underline underline-offset-4" href="/modulos/declaracion-islr/">declaración de ISLR</a> y el alcance completo en <a class="font-bold text-primary underline underline-offset-4" href="/modulos/tributario-seniat/">Tributación SENIAT</a>. También puedes comparar planes en <a class="font-bold text-primary underline underline-offset-4" href="/precios/">precios</a> o <a class="font-bold text-primary underline underline-offset-4" href="${SITE.demoLoginUrl}" target="_blank" rel="noopener">entrar al demo en vivo</a> con datos de prueba.</p>`,
      },
    ],
    moduleSlug: "retenciones",
    moduleLabel: "Retenciones de IVA e ISLR",
    closing:
      "Descarga el XML, la Planilla ARC y los comprobantes del período desde el mismo lugar donde registraste las retenciones: sin reconstruir archivos en Excel.",
    related: [
      "validar-rif-seniat-libros-compras-ventas",
      "checklist-cierre-contable-mensual-venezuela",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
    ],
  },
  {
    slug: "calcular-prestaciones-sociales-lottt-142-venezuela",
    title: "Cálculo prestaciones sociales LOTTT art. 142 | Cuadre",
    h1: "Cómo calcular la garantía de prestaciones sociales en Venezuela según el Art. 142 de la LOTTT",
    description:
      "Cómo calcular la garantía de prestaciones sociales (LOTTT art. 142): depósito trimestral de 15 días, días adicionales y retroactivo al egresar.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["Prestaciones sociales", "LOTTT art. 142", "Nómina Venezuela", "Garantía de prestaciones"],
    intro:
      "La garantía de prestaciones sociales es uno de los cálculos que más consultas genera entre contadores y empleadores. La LOTTT no pide una sola cuenta: exige depósitos trimestrales, días adicionales por antigüedad y, al terminar la relación laboral, comparar dos vías y pagar la mayor. Aquí está el método completo y cómo automatizarlo sin perder el asiento contable.",
    sections: [
      {
        h2: "Qué es la garantía de prestaciones sociales (Art. 142 LOTTT)",
        paragraphs: [
          "El artículo 142 de la Ley Orgánica del Trabajo, los Trabajadores y las Trabajadoras (LOTTT) creó la garantía de prestaciones sociales: una cuenta a nombre del trabajador donde el patrono deposita trimestralmente lo que corresponda, con sus intereses, y que se entrega al finalizar la relación laboral.",
          "La base de cálculo no es el sueldo básico: es el salario integral, compuesto por el salario normal más la alícuota de bono vacacional y la alícuota de utilidades. Usar solo el sueldo básico subestima la garantía y genera diferencias que luego hay que pagar con recargos.",
        ],
      },
      {
        h2: "Depósito trimestral: 15 días cada tres meses",
        paragraphs: [
          "Cada trimestre, el patrono deposita el equivalente a 15 días de salario integral en la institución financiera que elija el trabajador. El depósito se hace al cierre del trimestre, según el calendario que fija la ley y su reglamento.",
          "Además de la garantía, el trabajador genera intereses sobre el saldo acumulado. Esos intereses se calculan con la tasa promedio del Banco Central de Venezuela y deben quedar registrados y reflejados en la contabilidad.",
        ],
      },
      {
        h2: "Días adicionales por antigüedad",
        paragraphs: [
          "Después del primer año de servicio, la garantía aumenta con días adicionales: dos días de salario integral por cada año de antigüedad, acumulativos, con un tope de 30 días. Es decir, a partir del segundo año el cálculo deja de ser únicamente el depósito trimestral de 15 días.",
          "La antigüedad se mide por años de servicio continuos o discontinuos, y para calcularla necesitas la fecha de ingreso, el salario integral de cada trimestre y el saldo acumulado con intereses. Ahí es donde las hojas de cálculo suelen quedar desfasadas.",
        ],
      },
      {
        h2: "Cálculo retroactivo al terminar la relación laboral",
        paragraphs: [
          "Cuando el trabajador renuncia o es despedido, la LOTTT obliga a comparar dos vías y pagar la que resulte mayor:",
        ],
        bullets: [
          "Opción A: el total de la garantía depositada más sus intereses.",
          "Opción B: 30 días de salario integral por cada año de servicio, o por fracción superior a seis meses.",
          "Si la opción B supera lo acumulado en la garantía, la diferencia se paga como ajuste retroactivo.",
        ],
        html: `<p>A eso se suman los conceptos de la liquidación que correspondan (vacaciones pendientes, bono vacacional, utilidades fraccionadas, entre otros), que son distintos de las prestaciones sociales y se calculan por separado. El ajuste retroactivo tiene efecto contable: no es solo un pago, es un gasto del período que debe quedar con su asiento y su soporte.</p>`,
      },
      {
        h2: "Ejemplo ilustrativo del depósito trimestral",
        paragraphs: [
          "Supongamos un trabajador con salario integral de US$ 600 mensuales, es decir, US$ 20 diarios. El depósito del trimestre equivale a 15 días: 15 × US$ 20 = US$ 300. Si tiene más de un año de antigüedad, se agregan los días adicionales que le correspondan según los años de servicio acumulados.",
          "Al egreso, el sistema debe comparar el saldo de la garantía con intereses contra el cálculo de 30 días por año al último salario integral y pagar la diferencia si esta última vía resulta mayor. Es un cálculo de prueba y error que en Excel se rompe con cada aumento de sueldo.",
        ],
      },
      {
        h2: "Cómo Cuadre lo automatiza junto con los asientos contables",
        html: `<p>En Cuadre la nómina se corre mensual o quincenal y el sistema acumula la <a class="font-bold text-primary underline underline-offset-4" href="/modulos/nomina/">garantía de prestaciones sociales por trimestre</a> según el art. 142 de la LOTTT, calcula los días adicionales por antigüedad y los intereses a tasa promedio BCV. Al liquidar, muestra la opción A y la opción B con el monto mayor y permite previsualizar antes de confirmar.</p>
<p>Cada corrida genera su asiento contable con las provisiones laborales, de modo que el gasto, el pasivo y los intereses quedan cuadrados en la misma base de datos. Puedes hacer una simulación rápida en nuestra <a class="font-bold text-primary underline underline-offset-4" href="/calculadoras/prestaciones-sociales/">calculadora gratuita de prestaciones sociales LOTTT</a>, revisar la contabilidad asociada en <a class="font-bold text-primary underline underline-offset-4" href="/modulos/contabilidad-general/">Contabilidad General</a> o entrar al <a class="font-bold text-primary underline underline-offset-4" href="${SITE.demoLoginUrl}" target="_blank" rel="noopener">demo en vivo</a> para correr una nómina de prueba.</p>`,
      },
    ],
    moduleSlug: "nomina",
    moduleLabel: "Nómina Venezuela",
    closing:
      "Calcular prestaciones no debería depender de una hoja de cálculo que nadie recuerda cómo funciona. Prueba el demo y revisa el cálculo trimestre por trimestre.",
    related: [
      "nomina-venezuela-que-debe-calcular-tu-sistema",
      "checklist-cierre-contable-mensual-venezuela",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
    ],
  },
  {
    slug: "validar-rif-seniat-libros-compras-ventas",
    title: "Validar RIF SENIAT y libros de compras y ventas | Cuadre",
    h1: "Cómo validar el RIF ante el SENIAT y automatizar tus Libros de Compras y Ventas en Venezuela",
    description:
      "Cómo validar el RIF ante el SENIAT, evitar multas por datos errados de proveedores y clientes y automatizar tus libros de compras y ventas con tasa BCV.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["RIF SENIAT", "Libros de Compras y Ventas", "Facturación", "Tasa BCV", "IVA Venezuela"],
    intro:
      "Un RIF mal digitado no es un detalle: contamina la factura, los libros de compras y ventas, las retenciones y la declaración de IVA. Para un despacho que carga decenas de documentos al mes, la validación de RIF y la carga masiva multimoneda son los dos controles que más tiempo y molestias ahorran. Esta guía explica cómo ordenarlos.",
    sections: [
      {
        h2: "Por qué validar el RIF es el primer control frente al SENIAT",
        paragraphs: [
          "El RIF identifica al contribuyente ante el SENIAT y aparece en cada factura, comprobante de retención y libro fiscal. Si el RIF de un proveedor está mal escrito, el crédito fiscal de esa factura queda en riesgo, la retención se reporta a un sujeto que no existe y el libro de compras no cuadra con la declaración de IVA.",
          "Lo mismo ocurre del lado de las ventas: un RIF inválido en la factura emitida puede hacer que tu cliente no pueda deducir el gasto ni usar el crédito fiscal, y eso se convierte en un reclamo que llega a tu despacho. Validar antes de guardar es más barato que corregir después.",
        ],
      },
      {
        h2: "Cómo se compone el RIF y cómo validarlo",
        paragraphs: [
          "El RIF tiene una letra que identifica el tipo de contribuyente (por ejemplo, J para personas jurídicas, V para naturales, E para extranjeros y G para entes gubernamentales), ocho dígitos y un dígito verificador.",
          "La validación no es solo revisar que tenga nueve caracteres: hay que confirmar la letra, la longitud y el dígito verificador mediante el algoritmo módulo 11 que usa el SENIAT. Un RIF que pasa la vista pero falla el dígito verificador es un error que el sistema debe detener antes de guardar el contacto.",
          "Además, conviene verificar que la razón social coincida con la del RIF y con la factura recibida. La consulta en línea en el portal del SENIAT es el complemento ideal cuando el cliente es nuevo o cambió de datos.",
        ],
      },
      {
        h2: "Errores que más se repiten con proveedores y clientes",
        bullets: [
          "RIF con la letra cambiada (J por G, V por E) o con ceros iniciales de más.",
          "Dígito verificador copiado mal desde una factura manuscrita o escaneada.",
          "Contactos duplicados: el mismo proveedor creado dos veces con RIF distintos.",
          "Facturas de compras sin RIF o con RIF de persona natural cuando el proveedor es una empresa.",
          "Montos en dólares o euros registrados sin convertir a bolívares a la tasa BCV de la fecha.",
          "Notas de crédito y débito sin vincular a la factura original, lo que descuadra los libros.",
        ],
      },
      {
        h2: "Qué revisa el SENIAT en los Libros de Compras y Ventas",
        paragraphs: [
          "Los libros fiscales son el espejo de la declaración de IVA. El libro de ventas resume las facturas emitidas con su base imponible, IVA y número de comprobante; el libro de compras hace lo propio con las facturas recibidas y sustenta el crédito fiscal.",
          "Cuando el libro no coincide con la declaración, aparecen las diferencias que el SENIAT detecta en los cruces de información. Por eso el libro debe salir del mismo registro que alimenta la facturación y la contabilidad, en bolívares y a tasa BCV, no de una transcripción posterior en Excel.",
          "La vigencia fiscal importa: un período ya declarado no debería cambiar sin control. Cualquier corrección debe quedar documentada y trazable.",
        ],
        html: `<p>Para que ese cruce cierre sin diferencias, revisa la guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/tasa-bcv-en-la-contabilidad-venezuela/">tasa BCV en la contabilidad</a> y el <a class="font-bold text-primary underline underline-offset-4" href="/blog/checklist-cierre-contable-mensual-venezuela/">checklist de cierre contable mensual</a>. Y si estás eligiendo herramienta, compara en la guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/software-contable-venezuela-cuanto-cuesta-como-elegir/">software contable en Venezuela</a>.</p>`,
      },
      {
        h2: "Cómo agilizar la carga masiva de facturas multimoneda",
        html: `<p>En un despacho contable la carga de facturas es el cuello de botella. Cuadre incluye la <a class="font-bold text-primary underline underline-offset-4" href="/modulos/facturacion-pagos/">Carga Rápida Modo Despacho</a>: una grilla tipo hoja de cálculo donde registras muchas facturas de compras y ventas seguidas, buscas o creas el contacto al vuelo y el sistema valida el RIF antes de guardar.</p>
<p>Cada factura en USD o EUR se convierte a bolívares con la <a class="font-bold text-primary underline underline-offset-4" href="/modulos/tasas-bcv-multimoneda/">tasa BCV automática</a>, con su historial documentado. Al confirmar el lote, las facturas alimentan el <a class="font-bold text-primary underline underline-offset-4" href="/modulos/libros-reportes/">Libro de Compras y el Libro de Ventas</a> en bolívares y la declaración de IVA del período, sin volver a transcribir nada. Compara el alcance en <a class="font-bold text-primary underline underline-offset-4" href="/precios/">precios</a> o <a class="font-bold text-primary underline underline-offset-4" href="${SITE.demoLoginUrl}" target="_blank" rel="noopener">abre el demo en vivo</a> con tus propios casos.</p>`,
      },
      {
        h2: "Checklist antes de cerrar el período",
        bullets: [
          "RIF válidos en todos los contactos nuevos y recurrencia revisada.",
          "Facturas en divisas convertidas con la tasa BCV de su fecha.",
          "Notas de crédito y débito vinculadas a su factura original.",
          "Libro de compras y libro de ventas cuadrados contra la contabilidad.",
          "Retenciones de IVA e ISLR incluidas en el libro y en la declaración.",
          "Respaldo del período y de los soportes descargados.",
        ],
      },
    ],
    moduleSlug: "libros-reportes",
    moduleLabel: "Libros y Reportes",
    closing:
      "Validar el RIF y automatizar la carga no es un lujo: es la diferencia entre cerrar el mes en horas o en días. Prueba el demo con tus propios casos.",
    related: [
      "checklist-cierre-contable-mensual-venezuela",
      "tasa-bcv-en-la-contabilidad-venezuela",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
    ],
  },
  {
    slug: "software-contable-venezuela-cuanto-cuesta-como-elegir",
    title: "Software contable en Venezuela: precio y guía | Cuadre",
    h1: "Software contable en Venezuela: cuánto cuesta y cómo elegir",
    description:
      "Cuánto cuesta un software contable en Venezuela: modelos de cobro, precio de Cuadre, costos ocultos y criterios para elegir el sistema de tu despacho.",
    published: "2026-12-20",
    updated: "2026-12-20",
    minutes: 7,
    author: "Equipo Cuadre",
    tags: ["Software contable Venezuela", "Precio software contable", "Sistemas contables", "Contabilidad en la nube", "Cuadre"],
    intro:
      "Elegir un software contable en Venezuela no es comparar la mensualidad más baja: es estimar cuánto cuesta de verdad, qué incluye cada plan y si el sistema aguanta el cierre de tus clientes. Esta guía explica los modelos de cobro del mercado, el precio de Cuadre sin letra pequeña y los criterios que conviene exigir antes de pagar.",
    sections: [
      {
        h2: "Qué debe resolver un software contable en Venezuela",
        paragraphs: [
          "Un software contable en Venezuela tiene que hacer mucho más que emitir facturas. El sistema debe llevar contabilidad bajo normas VEN-NIF, aplicar la tasa oficial del BCV a operaciones en bolívares, dólares y euros, y producir los formatos que exige el SENIAT sin retrabajo en Excel.",
          "Si solo factura o solo registra gastos, no es un sistema contable: es una pieza suelta. En un despacho, la contabilidad, la facturación, las retenciones, los libros y la nómina deben salir de la misma base de datos; de lo contrario, cada cierre vuelve a convertirse en una reconciliación entre archivos.",
        ],
        html: `<p>Puedes ver el alcance de cada área en los <a class="font-bold text-primary underline underline-offset-4" href="/modulos/">módulos de Cuadre</a>.</p>`,
      },
      {
        h2: "Cuánto cuesta un software contable en Venezuela: los modelos de cobro",
        paragraphs: [
          "En el mercado venezolano conviven varios modelos de precio. Comparar la cifra mensual sin entender qué cobra cada uno lleva a decisiones caras a los pocos meses.",
        ],
        html: `<div class="overflow-x-auto">
<table class="w-full min-w-[560px] border-collapse text-left text-sm sm:text-base">
  <thead>
    <tr class="border-b border-box-border text-heading-1">
      <th class="py-2 pr-4 font-semibold">Modelo</th>
      <th class="py-2 pr-4 font-semibold">Cómo cobra</th>
      <th class="py-2 font-semibold">Qué revisar</th>
    </tr>
  </thead>
  <tbody class="text-heading-3">
    <tr class="border-b border-box-border"><td class="py-2 pr-4 font-medium text-heading-2">Licencia de escritorio</td><td class="py-2 pr-4">Pago único o anual por licencia, a veces por módulo</td><td class="py-2">Instalación, servidor o VPS, soporte y actualizaciones suelen cobrarse aparte.</td></tr>
    <tr class="border-b border-box-border"><td class="py-2 pr-4 font-medium text-heading-2">Suscripción por empresa o usuario</td><td class="py-2 pr-4">Mensualidad o anualidad según cantidad de RIF y usuarios</td><td class="py-2">Cuánto sube al sumar cada cliente, cada usuario o cada módulo fiscal.</td></tr>
    <tr class="border-b border-box-border"><td class="py-2 pr-4 font-medium text-heading-2">Plan con empresas ilimitadas</td><td class="py-2 pr-4">Una sola mensualidad por despacho, sin límite de RIF ni de usuarios</td><td class="py-2">Qué módulos incluye y si las actualizaciones y los respaldos están incluidos.</td></tr>
    <tr class="border-b border-box-border"><td class="py-2 pr-4 font-medium text-heading-2">Freemium o gratuito</td><td class="py-2 pr-4">$0 con límites de empresas, asientos o funciones</td><td class="py-2">Si el tope se alcanza a mitad de mes o si los reportes fiscales son de pago.</td></tr>
    <tr><td class="py-2 pr-4 font-medium text-heading-2">A medida o ERP</td><td class="py-2 pr-4">Implementación inicial fuerte más mantenimiento mensual</td><td class="py-2">Tiempo de implantación, dependencia del proveedor y costo de cada cambio.</td></tr>
  </tbody>
</table>
</div>
<p>Sea cual sea el modelo, pide siempre el costo total de los primeros doce meses: activación, mensualidades, usuarios, empresas, módulos adicionales, capacitación y soporte. El precio real es ese, no la cuota de la portada.</p>`,
      },
      {
        h2: "Cuánto cuesta Cuadre: precio del Plan Nube",
        paragraphs: [
          "En Cuadre hay un solo plan, el Plan Nube, con empresas y usuarios ilimitados. La activación cuesta $150 e incluye la parametrización de la empresa y la capacitación inicial. El primer mes se paga junto con la activación: $75 adicionales, para un total de $225 el primer día. A partir del mes 2, la mensualidad es de $75.",
          "Si prefieres pago anual, son $750 al año en un solo pago: equivale a pagar 10 meses en lugar de 12, es decir, te ahorras dos mensualidades y no pagas activación. Todo se factura y se paga en bolívares a la tasa oficial del BCV del día, por Pago Móvil o transferencia bancaria nacional.",
        ],
        html: `<ul class="list-disc space-y-2 pl-6 marker:text-primary">
  <li>Empresas y usuarios ilimitados dentro de tu cuenta.</li>
  <li>Hosting en la nube 24/7 con conexión SSL.</li>
  <li>Respaldos automáticos diarios de la base de datos.</li>
  <li>Actualizaciones normativas del SENIAT incluidas.</li>
  <li>Soporte técnico y capacitación inicial incluidos.</li>
</ul>
<p>La ventaja de una mensualidad fija se nota cuando la cartera crece:</p>
<div class="overflow-x-auto">
<table class="w-full min-w-[460px] border-collapse text-left text-sm sm:text-base">
  <thead>
    <tr class="border-b border-box-border text-heading-1">
      <th class="py-2 pr-4 font-semibold">Empresas que llevas</th>
      <th class="py-2 pr-4 font-semibold">Costo mensual por empresa*</th>
      <th class="py-2 font-semibold">Mensualidad total</th>
    </tr>
  </thead>
  <tbody class="text-heading-3">
    <tr class="border-b border-box-border"><td class="py-2 pr-4">5</td><td class="py-2 pr-4">$15,00</td><td class="py-2">$75</td></tr>
    <tr class="border-b border-box-border"><td class="py-2 pr-4">10</td><td class="py-2 pr-4">$7,50</td><td class="py-2">$75</td></tr>
    <tr class="border-b border-box-border"><td class="py-2 pr-4">20</td><td class="py-2 pr-4">$3,75</td><td class="py-2">$75</td></tr>
    <tr><td class="py-2 pr-4">30</td><td class="py-2 pr-4">$2,50</td><td class="py-2">$75</td></tr>
  </tbody>
</table>
</div>
<p class="text-sm text-heading-3">*Cálculo referencial sobre la mensualidad de $75; no incluye la activación única de $150.</p>
<p>Frente a un esquema que cobra, por ejemplo, $10 al mes por cada empresa, la diferencia crece rápido: con 10 clientes serían $100 mensuales y con 30 clientes, $300. En Cuadre la mensualidad no cambia. Puedes confirmar el detalle vigente en la página de <a class="font-bold text-primary underline underline-offset-4" href="/precios/">precios</a>.</p>`,
      },
      {
        h2: "8 criterios para elegir software contable en Venezuela",
        paragraphs: [
          "Antes de firmar con cualquier proveedor, evalúa estos puntos con un caso real de tu despacho:",
        ],
        bullets: [
          "Cobertura fiscal venezolana: declaración de IVA en Forma 30, retenciones de IVA en TXT de 13 columnas, retenciones de ISLR en XML y Planilla ARC (Decreto 1.808), IGTF e impuestos municipales, actualizados a la normativa vigente.",
          "Contabilidad VEN-NIF de verdad: plan de cuentas, asientos con partida doble validada, cierre de períodos, ajuste por inflación NIC 29 y estados financieros.",
          "Multimoneda con tasa BCV automática: conversión desde USD y EUR con historial documentado y soporte en PDF.",
          "Nómina venezolana: LOTTT, IVSS, FAOV, INCES, LOPCYMAT, prestaciones sociales, liquidaciones y TXT bancario.",
          "Límites de uso claros: cuántas empresas, usuarios y asientos incluye y cuánto cuesta cada adicional.",
          "Tus datos son tuyos: posibilidad de exportar reportes, libros y respaldos cuando lo necesites.",
          "Seguridad y auditoría: respaldos automáticos, conexión SSL y bitácora de quién hizo cada cambio.",
          "Soporte y actualizaciones: atención en español, capacitación inicial y cambios normativos incluidos.",
        ],
      },
      {
        h2: "Señales de alerta al comparar proveedores",
        bullets: [
          "No te dejan probar el sistema con datos de prueba antes de pagar.",
          "Cobran por cada empresa, cada usuario o cada actualización normativa.",
          "No queda claro de dónde sale la tasa BCV ni hay historial de las tasas aplicadas.",
          "No pueden exportar tu información si decides cambiar de sistema.",
          "El programa vive en una sola computadora y el respaldo depende de que alguien se acuerde.",
          "El soporte responde tarde o no conoce los formatos del SENIAT.",
        ],
        paragraphs: [
          "Ninguna de estas señales es un detalle menor: cada una se convierte en horas de trabajo no facturadas o en un riesgo fiscal para tus clientes.",
        ],
      },
      {
        h2: "Cómo probar el sistema antes de pagar",
        html: `<p>La prueba definitiva es usar el sistema con un caso real tuyo. En Cuadre puedes entrar al <a class="font-bold text-primary underline underline-offset-4" href="${SITE.demoLoginUrl}" target="_blank" rel="noopener">demo en vivo</a> sin registro ni instalación y explorar los módulos con datos de prueba: facturación, asientos, nómina, retenciones y libros.</p>
<p>Antes de decidir, revisa también cómo se resuelve tu día a día en las guías de <a class="font-bold text-primary underline underline-offset-4" href="/blog/checklist-cierre-contable-mensual-venezuela/">cierre contable mensual</a>, <a class="font-bold text-primary underline underline-offset-4" href="/blog/validar-rif-seniat-libros-compras-ventas/">Libros de Compras y Ventas</a>, <a class="font-bold text-primary underline underline-offset-4" href="/blog/calcular-prestaciones-sociales-lottt-142-venezuela/">prestaciones sociales</a> y <a class="font-bold text-primary underline underline-offset-4" href="/blog/planilla-arc-xml-retenciones-islr-seniat/">Planilla ARC y XML de retenciones de ISLR</a>. Si quieres comparar con calma, revisa <a class="font-bold text-primary underline underline-offset-4" href="/precios/">precios</a> y el módulo de <a class="font-bold text-primary underline underline-offset-4" href="/modulos/contabilidad-general/">Contabilidad General</a>.</p>`,
      },
      {
        h2: "Conclusión: el precio importa, pero el costo total manda",
        paragraphs: [
          "Un software contable barato que obliga a rehacer libros en Excel termina costando más que una mensualidad bien elegida. Al revés, un sistema completo que no se adapta a tu forma de trabajar tampoco sirve.",
          "Haz una lista de lo que necesitas hoy y en dos años, pide el costo total de los primeros doce meses, pruébalo con un cliente real y decide con números.",
        ],
      },
    ],
    moduleSlug: "contabilidad-general",
    moduleLabel: "Contabilidad General",
    closing:
      "Compara el costo total, no solo la mensualidad: pruébalo con un cliente real antes de decidir.",
    related: [
      "sistema-contable-nube-o-escritorio-venezuela",
      "checklist-cierre-contable-mensual-venezuela",
      "validar-rif-seniat-libros-compras-ventas",
    ],
  },
  {
    slug: "que-sistema-usar-contabilidad-negocio-venezuela",
    title: "¿Qué sistema usar para llevar la contabilidad de mi negocio?",
    h1: "Qué sistema usar para llevar la contabilidad de tu negocio en Venezuela",
    description:
      "Excel, software de escritorio o contabilidad en la nube: qué opción te conviene según tu negocio en Venezuela y qué debe cumplir cualquier sistema.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["elección de software", "pymes", "contabilidad general"],
    intro:
      "Es la pregunta que más llega por WhatsApp, y la respuesta honesta depende de tu volumen de operaciones y de quién lleva la contabilidad. En Venezuela, apenas tu negocio maneja operaciones en divisas, IGTF o más de una empresa, Excel deja de ser práctico y la decisión real está entre un software de escritorio o un sistema en la nube.",
    sections: [
      {
        h2: "La respuesta corta",
        paragraphs: [
          "Si tu negocio tiene muy pocas operaciones al mes y la contabilidad la lleva un asesor externo con sus propias herramientas, Excel puede servir temporalmente. Si administras varias empresas, necesitas libros fiscales ordenados cada mes o trabajas en multimoneda, necesitas un sistema contable.",
          "El contexto venezolano exige cuatro puntos clave: tasa BCV diaria, control de IGTF en pagos en divisas, ajuste por inflación y formatos oficiales del SENIAT. Un sistema que no resuelva eso te devolverá al Excel.",
        ],
      },
      {
        h2: "Excel, escritorio o nube: qué mirar primero",
        bullets: [
          "¿Cuántas empresas necesito administrar hoy y el próximo año? Si son varias, prioriza planes con empresas ilimitadas.",
          "¿El sistema sincroniza la tasa BCV automáticamente o se carga a mano cada día?",
          "¿Genera los libros de compras y ventas, el TXT de retenciones de IVA y el XML + Planilla ARC de ISLR?",
          "¿Calcula nómina según la LOTTT, con prestaciones sociales (art. 142), vacaciones y utilidades?",
          "¿Dónde están tus respaldos si falla la computadora de la oficina?",
        ],
      },
      {
        h2: "Prueba antes de decidir",
        html: `<p>Cualquiera que sea el camino que elijas, la prueba real es cerrar un mes completo con tus datos. Puedes revisar nuestra <a class="font-bold text-primary underline underline-offset-4" href="/comparativa/">comparativa frente a Excel, escritorio y nube regional</a> o entrar directo al <a class="font-bold text-primary underline underline-offset-4" href="${SITE.demoLoginUrl}" target="_blank" rel="noopener">demo en vivo de Cuadre</a>.</p>`,
      },
    ],
    moduleSlug: "contabilidad-general",
    moduleLabel: "Contabilidad General",
    closing:
      "Elige el sistema que te ahorre horas reales en cada cierre mensual y te permita crecer sin recargos por empresa.",
    related: [
      "sistemas-contables-mas-usados-venezuela-2027",
      "sistema-contable-nube-o-escritorio-venezuela",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
    ],
  },
  {
    slug: "sistemas-contables-mas-usados-venezuela-2027",
    title: "Sistemas contables más usados en Venezuela",
    h1: "Los sistemas contables más usados en Venezuela y cuál te conviene",
    description:
      "Panorama real de los sistemas contables en Venezuela: clásicos de escritorio, plataformas en la nube y Excel. Fortalezas de cada uno y cómo elegir.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 7,
    author: "Equipo Cuadre",
    tags: ["comparativas", "software contable", "pymes"],
    intro:
      "En Venezuela conviven programas clásicos instalados en computadora, plataformas regionales en la nube y sistemas venezolanos nativos en la nube diseñados alrededor del SENIAT, la tasa BCV y la LOTTT.",
    sections: [
      {
        h2: "Escritorio clásico vs. nube regional vs. nube venezolana",
        paragraphs: [
          "Los sistemas de escritorio locales ofrecen profundidad operativa, pero suelen cobrar licencias por empresa o por equipo y dejan el respaldo bajo responsabilidad de la oficina. Las plataformas regionales en la nube facilitan el acceso remoto, pero no siempre priorizan las planillas y particularidades fiscales venezolanas.",
          "Cuadre nació para el flujo del contador y la empresa en Venezuela: contabilidad VEN-NIF, declaraciones SENIAT, retenciones TXT 13 columnas y XML/ARC, IGTF 3%, nómina LOTTT, ajuste por inflación NIC 29 y empresas y usuarios ilimitados en una sola mensualidad.",
        ],
      },
      {
        h2: "Cómo elegir según tu caso",
        html: `<p>Si quieres comparar punto por punto antes de decidir, revisa nuestra <a class="font-bold text-primary underline underline-offset-4" href="/comparativa/">tabla comparativa completa</a> o explora la solución para <a class="font-bold text-primary underline underline-offset-4" href="/para/despachos-contables/">despachos contables</a> y <a class="font-bold text-primary underline underline-offset-4" href="/para/comercios-farmacias/">comercios y farmacias</a>.</p>`,
      },
    ],
    moduleSlug: "contabilidad-general",
    moduleLabel: "Contabilidad General",
    closing:
      "Más usado no siempre significa mejor para tu caso: prueba un cierre real en el demo antes de contratar.",
    related: [
      "que-sistema-usar-contabilidad-negocio-venezuela",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
      "checklist-cierre-contable-mensual-venezuela",
    ],
  },
  {
    slug: "como-generar-txt-retenciones-iva-seniat-13-columnas",
    title: "Cómo generar el TXT de retenciones de IVA de 13 columnas SENIAT",
    h1: "Cómo generar el archivo TXT de retenciones de IVA de 13 columnas para el SENIAT",
    description:
      "Guía práctica para armar y validar el archivo TXT de retenciones de IVA en formato de 13 columnas del SENIAT sin errores de carga ni rechazos.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 5,
    author: "Equipo Cuadre",
    tags: ["Retenciones IVA", "TXT 13 columnas", "SENIAT", "Contribuyentes Especiales"],
    intro:
      "Para los agentes de retención en Venezuela, cada quincena o período implica presentar el archivo TXT de retenciones de IVA ante el portal del SENIAT. Un espacio mal puesto o un RIF sin formato provoca rechazos inmediatos.",
    sections: [
      {
        h2: "Qué valida el portal del SENIAT en el TXT",
        bullets: [
          "Separación exacta de las 13 columnas reglamentarias mediante tabulaciones.",
          "RIF del agente de retención y del proveedor sin guiones y en el formato esperado.",
          "Período impositivo, fecha de documento, número de factura, número de control y número de comprobante consistentes.",
          "Base imponible, monto exento, alícuota aplicada e impuesto retenido cuadrados al céntimo.",
        ],
      },
      {
        h2: "Cómo evitar errores manuales en cada declaración",
        html: `<p>En lugar de armar el archivo en macros de Excel, en Cuadre cargas tus facturas de compra, aplicas el porcentaje de retención correspondiente y el módulo de <a class="font-bold text-primary underline underline-offset-4" href="/modulos/retenciones/">Retenciones de IVA e ISLR</a> exporta automáticamente el <strong>TXT de 13 columnas</strong> junto con los comprobantes en PDF y el asiento contable.</p>`,
      },
    ],
    moduleSlug: "retenciones",
    moduleLabel: "Retenciones de IVA e ISLR",
    closing:
      "Automatizar el TXT de 13 columnas elimina los errores de formato y ahorra horas en cada período fiscal.",
    related: [
      "validar-rif-seniat-libros-compras-ventas",
      "como-hacer-xml-retenciones-islr-planilla-arc-decreto-1808",
      "checklist-cierre-contable-mensual-venezuela",
    ],
  },
  {
    slug: "como-hacer-xml-retenciones-islr-planilla-arc-decreto-1808",
    title: "Cómo hacer el XML de retenciones de ISLR y Planilla ARC (Decreto 1.808)",
    h1: "Cómo generar el archivo XML de retenciones de ISLR y la Planilla ARC bajo el Decreto 1.808",
    description:
      "Paso a paso para preparar el archivo XML de retenciones de ISLR y emitir la Planilla ARC en Venezuela conforme al Decreto 1.808 sin errores de cuadre.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 5,
    author: "Equipo Cuadre",
    tags: ["Retenciones ISLR", "XML SENIAT", "Planilla ARC", "Decreto 1.808"],
    intro:
      "Cada mes los agentes de retención de ISLR deben declarar en el portal del SENIAT mediante el archivo XML conforme al Decreto 1.808, y al cierre del año entregar la Planilla ARC a proveedores y trabajadores.",
    sections: [
      {
        h2: "Puntos críticos del archivo XML de ISLR",
        bullets: [
          "Clasificación correcta del código de concepto de retención según el tipo de servicio o persona.",
          "Aplicación adecuada del porcentaje y sustraendo cuando corresponda según la normativa vigente.",
          "Coincidencia exacta entre el total declarado en el XML mensual, la contabilidad y la Planilla ARC acumulada.",
        ],
      },
      {
        h2: "Cómo lo resuelve Cuadre automáticamente",
        html: `<p>Desde el módulo de <a class="font-bold text-primary underline underline-offset-4" href="/modulos/declaracion-islr/">Declaración de ISLR</a> y <a class="font-bold text-primary underline underline-offset-4" href="/modulos/retenciones/">Retenciones</a> generas tanto el archivo <strong>XML mensual</strong> como la <strong>Planilla ARC</strong> consolidada e individual en PDF, integrados con tu nómina y tus asientos contables.</p>`,
      },
    ],
    moduleSlug: "declaracion-islr",
    moduleLabel: "Declaración de ISLR",
    closing:
      "Cuando tus retenciones mensuales y tu nómina viven en la misma base de datos, la Planilla ARC anual cuadra sin reprocesos.",
    related: [
      "planilla-arc-xml-retenciones-islr-seniat",
      "como-generar-txt-retenciones-iva-seniat-13-columnas",
      "nomina-venezuela-que-debe-calcular-tu-sistema",
    ],
  },
  {
    slug: "como-calcular-igtf-pagos-mixtos-seniat-venezuela",
    title: "Cómo calcular el IGTF 3% en pagos mixtos y declararlo al SENIAT",
    h1: "Cómo calcular el IGTF 3% en pagos mixtos y declararlo ante el SENIAT",
    description:
      "Aprende a registrar y calcular el IGTF del 3% cuando un cliente paga una parte en bolívares y otra en divisas, y cómo reflejarlo en tus libros y declaración.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 5,
    author: "Equipo Cuadre",
    tags: ["IGTF 3%", "Pagos mixtos", "SENIAT", "Multimoneda BCV"],
    intro:
      "En el comercio venezolano es habitual recibir pagos mixtos: una parte de la factura por Pago Móvil o transferencia en bolívares y el resto en divisas en efectivo o moneda extranjera. Calcular el IGTF solo sobre la porción sujeta evita errores fiscales y contables.",
    sections: [
      {
        h2: "Regla práctica para pagos mixtos",
        bullets: [
          "Separa dentro de la misma cobranza el monto cancelado en bolívares (no sujeto al 3%) del monto pagado en divisas.",
          "Aplica el 3% exclusivamente sobre la porción efectivamente percibida en moneda extranjera, convertido a bolívares a la tasa oficial BCV del día.",
          "Registra el asiento contable de la percepción para que tu pasivo fiscal coincida con la planilla de declaración.",
        ],
      },
      {
        h2: "Control automatizado en Cuadre",
        html: `<p>El módulo de <a class="font-bold text-primary underline underline-offset-4" href="/modulos/igtf/">IGTF 3%</a> trabaja conectado con <a class="font-bold text-primary underline underline-offset-4" href="/modulos/facturacion-pagos/">Facturación y Pagos</a> y la <a class="font-bold text-primary underline underline-offset-4" href="/modulos/tasas-bcv-multimoneda/">tasa BCV del día</a> para calcular y preparar tu declaración quincenal o mensual sin hojas auxiliares.</p>`,
      },
    ],
    moduleSlug: "igtf",
    moduleLabel: "Declaración de IGTF 3%",
    closing:
      "Separar los pagos mixtos en el momento del registro mantiene tus libros fiscales y tu declaración de IGTF siempre cuadrados.",
    related: [
      "tasa-bcv-en-la-contabilidad-venezuela",
      "validar-rif-seniat-libros-compras-ventas",
      "checklist-cierre-contable-mensual-venezuela",
    ],
  },
  {
    slug: "declaracion-iva-venezuela-paso-a-paso",
    title: "Declaración de IVA en Venezuela paso a paso",
    h1: "Declaración de IVA en Venezuela paso a paso: libros, crédito y débito fiscal",
    description:
      "Guía práctica para preparar y presentar la declaración de IVA ante el SENIAT en Venezuela: contribuyentes ordinarios y especiales, libros de compras y ventas, y conciliación contable.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["Declaración IVA", "SENIAT", "Libro de Compras", "Libro de Ventas"],
    intro:
      "Presentar la declaración del Impuesto al Valor Agregado (IVA) ante el SENIAT sin sobresaltos no depende de llenar rápido el formulario en el portal fiscal, sino de haber conciliado antes el Libro de Compras, el Libro de Ventas y la contabilidad.",
    sections: [
      {
        h2: "Contribuyentes ordinarios vs. sujetos pasivos especiales",
        paragraphs: [
          "Antes de preparar el período, confirma el régimen de tu cliente según la Ley del IVA y su calificación vigente ante el SENIAT. Los contribuyentes ordinarios liquidan por período mensual calendario, mientras que los sujetos pasivos especiales se rigen por el calendario oficial de obligaciones especiales publicado por la administración tributaria.",
        ],
      },
      {
        h2: "El ciclo del IVA: débito fiscal, crédito fiscal y cuota tributaria",
        bullets: [
          "Débito fiscal: el impuesto cobrado a los clientes en tus facturas de venta y notas de débito emitidas.",
          "Crédito fiscal: el impuesto pagado a proveedores nacionales o en aduanas sobre compras y servicios necesarios para la actividad gravada, respaldados por facturas fiscales válidas.",
          "Cuota tributaria o excedente: si los débitos superan a los créditos resulta un impuesto a pagar; si los créditos son mayores, el excedente se traslada al período siguiente.",
        ],
      },
      {
        h2: "Qué revisar antes de cargar la declaración en el portal",
        bullets: [
          "Que todas las facturas de compra tengan RIF válido del proveedor y cumplan los requisitos de la normativa de facturación para dar derecho a crédito fiscal.",
          "Que las notas de crédito y débito estén registradas en el período correcto y rebajen o aumenten la base imponible según corresponda.",
          "Que las retenciones de IVA sufridas o practicadas coincidan con los comprobantes emitidos y el archivo TXT del período.",
          "Que los totales del Libro de Compras y del Libro de Ventas cuadren al céntimo con las cuentas contables de IVA crédito y débito fiscal.",
        ],
        html: `<p>Si necesitas validar comprobantes antes del cierre, revisa nuestra guía sobre <a class="font-bold text-primary underline underline-offset-4" href="/blog/validar-rif-seniat-libros-compras-ventas/">cómo validar RIF y cuadrar libros de compras y ventas</a>. En Cuadre, el módulo de <a class="font-bold text-primary underline underline-offset-4" href="/modulos/declaracion-iva/">Declaración de IVA</a> toma directamente los libros del período para evitar diferencias entre la contabilidad y el portal del SENIAT.</p>`,
      },
    ],
    moduleSlug: "declaracion-iva",
    moduleLabel: "Declaración de IVA",
    closing:
      "Cuando tus libros fiscales nacen de las mismas facturas contabilizadas, la declaración de IVA deja de ser un reproceso mensual y se convierte en una verificación de minutos.",
    related: [
      "validar-rif-seniat-libros-compras-ventas",
      "igtf-que-es-como-declararlo-venezuela",
      "como-generar-txt-retenciones-iva-seniat-13-columnas",
    ],
  },
  {
    slug: "igtf-que-es-como-declararlo-venezuela",
    title: "IGTF en Venezuela: qué es, a quién aplica y cómo declararlo",
    h1: "IGTF en Venezuela: qué es, quién lo percibe y cómo reflejarlo en tu contabilidad",
    description:
      "Guía clara sobre el Impuesto a las Grandes Transacciones Financieras (IGTF) en Venezuela: operaciones en divisas, percepción, registro contable y declaración ante el SENIAT.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 5,
    author: "Equipo Cuadre",
    tags: ["IGTF", "SENIAT", "Divisas", "Tasa BCV"],
    intro:
      "El Impuesto a las Grandes Transacciones Financieras (IGTF) impacta tanto a quien paga en moneda distinta al bolívar como a los comercios y empresas designados como agentes de percepción. Entender la mecánica evita contingencias fiscales y descuadres en caja.",
    sections: [
      {
        h2: "Qué grava el IGTF y quién actúa como agente de percepción",
        paragraphs: [
          "De acuerdo con la Ley de IGTF vigente y las providencias del SENIAT, el impuesto recae sobre los débitos bancarios de sujetos pasivos especiales y sobre los pagos realizados en moneda extranjera o criptoactivos distintos al bolívar cuando intervienen contribuyentes designados como agentes de percepción.",
        ],
      },
      {
        h2: "Cómo reflejar el IGTF en facturas, recibos y libros",
        bullets: [
          "Muestra el IGTF percibido de forma discriminada en el comprobante o factura, separado de la base imponible del IVA.",
          "Registra la cobranza en la moneda recibida y convierte el impuesto a bolívares utilizando la tasa oficial del BCV correspondiente a la fecha de la operación.",
          "Lleva el control diario de lo percibido en una cuenta de pasivo fiscal específica para conciliar contra la planilla de declaración del período.",
        ],
        html: `<p>Si manejas facturas canceladas parte en bolívares y parte en divisas, consulta también el paso a paso de <a class="font-bold text-primary underline underline-offset-4" href="/blog/como-calcular-igtf-pagos-mixtos-seniat-venezuela/">cálculo de IGTF en pagos mixtos</a> y cómo se automatiza desde el módulo de <a class="font-bold text-primary underline underline-offset-4" href="/modulos/igtf/">IGTF en Cuadre</a>.</p>`,
      },
      {
        h2: "Preparación de la declaración ante el SENIAT",
        paragraphs: [
          "Antes de declarar en el portal fiscal, verifica que la suma de los cobros sujetos a percepción coincida con los reportes de caja, punto de venta o transferencias en divisas, y revisa el calendario oficial vigente según tu calificación de contribuyente.",
        ],
      },
    ],
    moduleSlug: "igtf",
    moduleLabel: "Declaración de IGTF",
    closing:
      "Registrar el IGTF en el momento exacto del cobro, con la tasa BCV del día, elimina las diferencias al cierre del período tributario.",
    related: [
      "como-calcular-igtf-pagos-mixtos-seniat-venezuela",
      "contabilizar-tasa-bcv-multimoneda",
      "declaracion-iva-venezuela-paso-a-paso",
    ],
  },
  {
    slug: "contabilizar-tasa-bcv-multimoneda",
    title: "Cómo contabilizar la tasa BCV y la multimoneda sin descuadres",
    h1: "Cómo contabilizar la tasa BCV y operaciones multimoneda en Venezuela",
    description:
      "Criterio práctico para registrar operaciones en divisas a tasa oficial BCV, controlar cuentas por cobrar y pagar en dólares y reconocer el diferencial cambiario al cierre.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["Tasa BCV", "Multimoneda", "Diferencial cambiario", "VEN-NIF"],
    intro:
      "En Venezuela es común facturar, cobrar y pagar en divisas mientras los libros legales y las declaraciones fiscales se presentan en bolívares. Sin un criterio uniforme para la tasa BCV y el diferencial cambiario, el balance pierde consistencia rápidamente.",
    sections: [
      {
        h2: "Por qué la multimoneda desordena la contabilidad manual",
        paragraphs: [
          "Cuando una factura se emite a una tasa BCV y se cobra días después a otra tasa distinta, la diferencia entre ambos montos en bolívares no es un error de registro: es un diferencial cambiario que debe reconocerse contablemente para que la cuenta por cobrar quede en cero en ambas monedas.",
        ],
      },
      {
        h2: "Reglas operativas para mantener los libros cuadrados",
        bullets: [
          "Registra cada transacción en su moneda de origen y conviértela a bolívares con la tasa oficial BCV vigente a la fecha de la operación.",
          "Mantén un criterio documentado para fines de semana y feriados bancarios (usando la última tasa publicada aplicable según normativa).",
          "Al momento del cobro o pago parcial o total, calcula automáticamente la ganancia o pérdida en cambio respecto a la tasa histórica de la factura.",
          "Al cierre de cada mes, reexpresa los saldos monetarios abiertos en divisas (bancos, cuentas por cobrar y por pagar) a la tasa BCV de cierre.",
        ],
        html: `<p>Puedes ampliar el tratamiento de fechas no hábiles en <a class="font-bold text-primary underline underline-offset-4" href="/blog/tasa-bcv-en-la-contabilidad-venezuela/">tasa BCV en la contabilidad venezolana</a> o ver cómo Cuadre sincroniza y convierte cada asiento en <a class="font-bold text-primary underline underline-offset-4" href="/modulos/tasas-bcv-multimoneda/">Tasas BCV y Multimoneda</a>.</p>`,
      },
    ],
    moduleSlug: "tasas-bcv-multimoneda",
    moduleLabel: "Tasas BCV y Multimoneda",
    closing:
      "Llevar doble moneda nativa con tasa BCV automática evita cuadrar diferencias cambiarias a mano al final de cada mes.",
    related: [
      "tasa-bcv-en-la-contabilidad-venezuela",
      "ajuste-por-inflacion-nic-29-venezuela",
      "igtf-que-es-como-declararlo-venezuela",
    ],
  },
  {
    slug: "vacaciones-y-bono-vacacional-lottt-calculo",
    title: "Vacaciones y bono vacacional según la LOTTT en Venezuela",
    h1: "Vacaciones y bono vacacional según la LOTTT: base de cálculo y registro contable",
    description:
      "Cómo calcular los días de disfrute de vacaciones (art. 190 LOTTT), el bono vacacional (art. 192 LOTTT), el salario normal diario y su provisión contable en Venezuela.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["LOTTT", "Vacaciones", "Bono vacacional", "Nómina Venezuela"],
    intro:
      "Al cumplir un año de servicio ininterrumpido, todo trabajador en Venezuela adquiere el derecho a vacaciones remuneradas y a su bono vacacional. Conocer la diferencia entre ambos conceptos y la base salarial que exige la LOTTT evita reclamos laborales y errores en la provisión contable.",
    sections: [
      {
        h2: "Qué establecen los artículos 190 y 192 de la LOTTT",
        bullets: [
          "Días de vacaciones (art. 190 LOTTT): corresponden 15 días hábiles remunerados tras el primer año de servicio, más 1 día hábil adicional por cada año subsiguiente, hasta un máximo de 15 días hábiles adicionales.",
          "Bono vacacional (art. 192 LOTTT): bonificación especial pagadera al inicio del disfrute, equivalente a un mínimo de 15 días de salario normal más 1 día adicional por cada año de servicio, hasta un total de 30 días de salario normal.",
        ],
      },
      {
        h2: "Qué salario se toma como base para el cálculo",
        paragraphs: [
          "La LOTTT establece el salario normal (art. 104) como base de cálculo: la remuneración devengada en forma regular y permanente por la prestación del servicio, dividida entre 30 para obtener el salario diario normal cuando el pago es mensual. Si el trabajador percibe comisiones o remuneraciones variables regulares, se considera el promedio del período previsto en la ley.",
        ],
        html: `<p>Recuerda que el bono vacacional tiene carácter salarial e incide en el cálculo de utilidades y prestaciones. Puedes complementar este tema con nuestra <a class="font-bold text-primary underline underline-offset-4" href="/calculadoras/prestaciones-sociales/">calculadora de prestaciones sociales (art. 142 LOTTT)</a> y revisar qué debe automatizar tu <a class="font-bold text-primary underline underline-offset-4" href="/modulos/nomina/">módulo de nómina LOTTT</a>.</p>`,
      },
      {
        h2: "Provisión mensual en la contabilidad",
        paragraphs: [
          "Para no distorsionar el gasto del mes en que varios trabajadores salen de vacaciones, la buena práctica bajo VEN-NIF es provisionar mensualmente la doceava parte estimada de vacaciones y bono vacacional, ajustando contra el pago efectivo al momento del disfrute.",
        ],
      },
    ],
    moduleSlug: "nomina",
    moduleLabel: "Nómina LOTTT",
    closing:
      "Provisionar vacaciones y bono vacacional mes a mes mantiene reales tus costos laborales y evita sorpresas en el flujo de caja.",
    related: [
      "calcular-prestaciones-sociales-lottt-142-venezuela",
      "nomina-venezuela-que-debe-calcular-tu-sistema",
      "checklist-cierre-contable-mensual-venezuela",
    ],
  },
  {
    slug: "factura-fiscal-venezuela-requisitos",
    title: "Requisitos de una factura fiscal válida en Venezuela",
    h1: "Requisitos de una factura fiscal en Venezuela: qué revisar para no perder crédito fiscal",
    description:
      "Elementos obligatorios de la factura fiscal según la Providencia SNAT/2011/00071 y medios digitales (SNAT/2024/000102) en Venezuela para respaldar gastos y crédito fiscal de IVA.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 5,
    author: "Equipo Cuadre",
    tags: ["Factura fiscal", "SENIAT", "Providencia 00071", "Crédito fiscal"],
    intro:
      "No todo recibo, nota de entrega o comprobante digital sirve para respaldar un gasto deducible ni para aprovechar el crédito fiscal del IVA. Revisar los requisitos formales antes de contabilizar protege a tu cliente ante una fiscalización del SENIAT.",
    sections: [
      {
        h2: "Datos obligatorios en la factura fiscal (Providencia SNAT/2011/00071)",
        bullets: [
          "Denominación expresa de 'Factura', numeración consecutiva y número de control asignado por imprenta autorizada (o máquina/sistema fiscal autorizado).",
          "Nombre o razón social, domicilio fiscal y RIF vigente del emisor, junto con la fecha de emisión.",
          "Nombre o razón social, domicilio fiscal y RIF del adquirente cuando corresponda según su condición.",
          "Descripción clara del bien o servicio, cantidad, precio unitario, total de la operación y discriminación separada del IVA aplicable.",
          "En operaciones en moneda extranjera, indicación del equivalente en bolívares y la tasa oficial BCV aplicada conforme a la Ley del IVA.",
        ],
      },
      {
        h2: "Facturación por medios digitales (Providencia SNAT/2024/000102)",
        paragraphs: [
          "Para ventas realizadas a través de medios electrónicos, portales web o comercio digital, la Providencia SNAT/2024/000102 regula la emisión mediante sistemas informáticos e imprentas digitales autorizadas por el SENIAT, manteniendo los elementos esenciales de identificación, numeración y control fiscal.",
        ],
      },
      {
        h2: "Documentos que NO dan derecho a crédito fiscal",
        bullets: [
          "Notas de entrega, presupuestos, órdenes de compra o recibos simples sin número de control fiscal.",
          "Facturas con tachaduras, enmiendas, RIF vencido o datos fiscales del comprador omitidos o errados.",
        ],
        html: `<p>Antes de cerrar el Libro de Compras, valida cada documento en el portal fiscal o automatiza la revisión desde <a class="font-bold text-primary underline underline-offset-4" href="/modulos/facturacion-pagos/">Facturación y Pagos</a>. También puedes repasar cómo auditar proveedores en <a class="font-bold text-primary underline underline-offset-4" href="/blog/validar-rif-seniat-libros-compras-ventas/">validar RIF y libros de compras y ventas</a>.</p>`,
      },
    ],
    moduleSlug: "facturacion-pagos",
    moduleLabel: "Facturación y Pagos",
    closing:
      "Detectar una factura sin requisitos fiscales al momento de recibirla ahorra reparos tributarios y ajustes posteriores en el IVA.",
    related: [
      "validar-rif-seniat-libros-compras-ventas",
      "declaracion-iva-venezuela-paso-a-paso",
      "contabilizar-tasa-bcv-multimoneda",
    ],
  },
  {
    slug: "cerrar-mes-10-empresas-sin-excel",
    title: "Cómo cerrar el mes de 10 empresas sin morir en Excel",
    h1: "Cómo cerrar el mes de 10 o más empresas sin depender de hojas de Excel",
    description:
      "Flujo de trabajo para despachos y contadores independientes en Venezuela: cómo estandarizar el cierre contable multiempresa, controlar auxiliares y entregar libros a tiempo.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 5,
    author: "Equipo Cuadre",
    tags: ["Despachos contables", "Multiempresa", "Cierre contable", "Productividad"],
    intro:
      "Llevar una o dos empresas en hojas de cálculo parece manejable hasta que tu cartera llega a diez o quince clientes. En ese punto, los días previos a las declaraciones se convierten en una carrera contra archivos duplicados, fórmulas rotas y versiones distintas por correo.",
    sections: [
      {
        h2: "Los 4 cuellos de botella del cierre multiempresa en hojas sueltas",
        bullets: [
          "Tener que actualizar manualmente la tasa BCV y copiar tipos de cambio entre pestañas para cada cliente.",
          "Rehacer libros de compras y ventas por separado de la contabilidad general, generando diferencias al momento de declarar.",
          "No contar con una bitácora clara de qué auxiliar cargó cada comprobante o qué empresa ya fue conciliada.",
          "Riesgo de pérdida de información por fallas locales, falta de respaldos diarios o archivos renombrados.",
        ],
      },
      {
        h2: "Un flujo de cierre estandarizado en la nube",
        bullets: [
          "Centraliza toda tu cartera en una sola cuenta multiempresa con permisos por usuario y auditoría de cambios.",
          "Carga facturas de compra y venta con validación de RIF y genera los asientos contables y libros fiscales en un mismo paso.",
          "Estandariza la lista de verificación de cierre (bancos, libros, retenciones, nómina y estados financieros) para cada cliente.",
        ],
        html: `<p>Si diriges una firma o llevas varios clientes por tu cuenta, conoce la arquitectura diseñada específicamente para tu flujo en <a class="font-bold text-primary underline underline-offset-4" href="/para/despachos-contables/">Cuadre para despachos y contadores independientes</a> y revisa el módulo de <a class="font-bold text-primary underline underline-offset-4" href="/modulos/libros-reportes/">Libros y Reportes</a>.</p>`,
      },
    ],
    moduleSlug: "libros-reportes",
    moduleLabel: "Libros y Reportes",
    closing:
      "Estandarizar el cierre de tu cartera en un sistema multiempresa te devuelve horas cada semana y te permite crecer sin multiplicar errores.",
    related: [
      "checklist-cierre-contable-mensual-venezuela",
      "software-contable-venezuela-cuanto-cuesta-como-elegir",
      "plan-de-cuentas-ven-nif-pyme",
    ],
  },
  {
    slug: "plan-de-cuentas-ven-nif-pyme",
    title: "Plan de cuentas VEN-NIF PYME: cómo estructurarlo en Venezuela",
    h1: "Plan de cuentas VEN-NIF PYME en Venezuela: estructura recomendada y ajuste por inflación",
    description:
      "Cómo diseñar un plan de cuentas adaptado a BA VEN-NIF 8 y NIIF para las PYMES en Venezuela, separando saldos históricos, multimoneda y cuentas de ajuste por inflación.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["VEN-NIF PYME", "Plan de cuentas", "BA VEN-NIF 8", "Ajuste por inflación"],
    intro:
      "Un plan de cuentas heredado o desordenado obliga a improvisar reclasificaciones cada fin de año. En Venezuela, estructurarlo desde el inicio bajo los criterios de BA VEN-NIF 8 y la Sección 31 de las NIIF para las PYMES facilita tanto el control diario como la emisión de estados financieros reexpresados.",
    sections: [
      {
        h2: "Marco técnico: BA VEN-NIF 8 y NIIF para las PYMES",
        paragraphs: [
          "El Boletín de Aplicación BA VEN-NIF 8 emitido por la FCCPV define los principios de contabilidad generalmente aceptados en Venezuela y clasifica las normas aplicables a Grandes Entidades (VEN-NIF GE) y a Pequeñas y Medianas Entidades (VEN-NIF PYME). Para las PYME, el plan debe responder a la estructura de activos, pasivos, patrimonio, ingresos, costos, gastos y cuentas de ajuste por inflación financiero.",
        ],
      },
      {
        h2: "Cómo codificar los niveles sin complicar la operación",
        bullets: [
          "Nivel 1 (Clase): 1 Activo, 2 Pasivo, 3 Patrimonio, 4 Ingresos, 5 Costos, 6 Gastos Operativos y 7/8/9 según cuentas de otros resultados y ajuste por inflación.",
          "Nivel 2 y 3 (Grupo y Subgrupo): distingue claramente partidas corrientes de no corrientes y partidas monetarias de no monetarias.",
          "Nivel auxiliar: identifica bancos en bolívares y en divisas, cuentas por cobrar/pagar por tercero y obligaciones fiscales separadas (IVA, ISLR, IGTF, retenciones).",
        ],
      },
      {
        h2: "Cómo integrar el ajuste por inflación y el REMO",
        paragraphs: [
          "Para conservar la trazabilidad entre el costo histórico y el valor reexpresado (exigido por el BA VEN-NIF 2 y la Sección 31), conviene crear subcuentas complementarias de reexpresión para activos no monetarios y patrimonio, además de las cuentas específicas para registrar el Resultado Monetario del Período (REMO).",
        ],
        html: `<p>Profundiza en cómo funciona la reexpresión en nuestra guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/ajuste-por-inflacion-nic-29-venezuela/">ajuste por inflación bajo VEN-NIF</a> y conoce cómo <a class="font-bold text-primary underline underline-offset-4" href="/modulos/contabilidad-general/">Contabilidad General en Cuadre</a> incluye un plan de cuentas listo para personalizar.</p>`,
      },
    ],
    moduleSlug: "contabilidad-general",
    moduleLabel: "Contabilidad General VEN-NIF",
    closing:
      "Un buen plan de cuentas VEN-NIF PYME reduce reclasificaciones al cierre y deja tus estados financieros listos para análisis o auditoría.",
    related: [
      "ajuste-por-inflacion-nic-29-venezuela",
      "contabilizar-tasa-bcv-multimoneda",
      "cerrar-mes-10-empresas-sin-excel",
    ],
  },
  {
    slug: "cambios-seniat-2027-contribuyentes-especiales-rif-reforma-tributaria",
    title: "Cambios del SENIAT y reforma tributaria 2027 en Venezuela",
    h1: "Cambios del SENIAT para 2027: Sujetos Pasivos Especiales, RIF y novedades tributarias",
    description:
      "Resumen práctico para contadores de los cambios recientes del SENIAT rumbo a 2027: Providencia SNAT/2026/00099 sobre Sujetos Pasivos Especiales, RIF permanente (00080) y novedades fiscales.",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 6,
    author: "Equipo Cuadre",
    tags: ["SENIAT 2027", "Sujetos Pasivos Especiales", "Providencia 00099", "RIF"],
    intro:
      "El cierre de 2026 trajo una ola de providencias del SENIAT y ajustes tributarios que cambian el calendario, la calificación y los deberes formales de miles de empresas rumbo a 2027. Antes de iniciar el nuevo ejercicio fiscal, conviene auditar el estatus de cada cliente en tu cartera.",
    sections: [
      {
        h2: "Reclasificación de Sujetos Pasivos Especiales (Providencia SNAT/2026/00099)",
        paragraphs: [
          "Publicada en Gaceta Oficial N° 43.485 y vigente desde noviembre de 2026, la Providencia SNAT/2026/00099 actualizó los umbrales de ingresos para calificar como Sujeto Pasivo Especial (SPE), midiéndolos en múltiplos del tipo de cambio oficial de mayor valor publicado por el BCV.",
        ],
        bullets: [
          "En la práctica del portal SENIAT en Línea, muchos contribuyentes que no alcanzan los nuevos baremos pasaron a condición de Contribuyentes Ordinarios, cambiando su periodicidad de declaración de quincenal a mensual y desactivando módulos de retención.",
          "La providencia también excluye temporalmente a nuevos emprendimientos inscritos en el Registro Nacional de Emprendimiento durante sus primeros años de actividad.",
          "Recomendación operativa: revisa el portal fiscal de cada cliente antes de emitir retenciones o preparar declaraciones de 2027.",
        ],
      },
      {
        h2: "RIF permanente sin fecha de vencimiento (Providencia SNAT/2026/00080)",
        paragraphs: [
          "Bajo la Providencia SNAT/2026/00080, el Registro Único de Información Fiscal (RIF) dejó de tener fecha de vencimiento y pasó a un esquema permanente y digital. Esto no elimina el deber formal: sigue siendo obligatorio actualizar los datos en el portal ante cualquier cambio societario, de domicilio o de actividad económica dentro del plazo legal vigente.",
        ],
      },
      {
        h2: "Novedades fiscales para la planificación de 2027",
        bullets: [
          "Impuesto a los Grandes Patrimonios (IGP): las reformas de cierre de 2026 aprobaron su derogación e introdujeron una Declaración Informativa Anual de Patrimonio (DIAP) para sujetos obligados según umbral vigente.",
          "Alivio en cargas parafiscales: se eliminaron cinco aportes empresariales previos (ciencia y tecnología, deporte, turismo, drogas y responsabilidad social), manteniéndose la Contribución Especial para la Protección de las Pensiones.",
          "Unidad Tributaria y amnistía: la Unidad Tributaria se vincula al tipo de cambio oficial de mayor valor del BCV, y se abrió un marco de remisión para regularizar deudas atrasadas.",
        ],
        html: `<p>Ante cambios tan rápidos de estatus y calendarios, llevar la contabilidad en <a class="font-bold text-primary underline underline-offset-4" href="/modulos/tributario-seniat/">Tributario SENIAT de Cuadre</a> te permite adaptar la configuración de cada empresa (ordinario o especial) sin rehacer hojas de cálculo. Revisa también nuestra guía de <a class="font-bold text-primary underline underline-offset-4" href="/blog/declaracion-iva-venezuela-paso-a-paso/">declaración de IVA paso a paso</a>.</p>`,
      },
    ],
    moduleSlug: "tributario-seniat",
    moduleLabel: "Tributario SENIAT",
    closing:
      "Confirmar el estatus vigente de cada RIF en el portal del SENIAT antes de arrancar 2027 evita retenciones improcedentes y declaraciones fuera de calendario.",
    related: [
      "facturacion-digital-seniat-2027-providencia-00093-00084",
      "declaracion-iva-venezuela-paso-a-paso",
      "validar-rif-seniat-libros-compras-ventas",
    ],
  },
  {
    slug: "facturacion-digital-seniat-2027-providencia-00093-00084",
    title: "Facturación digital SENIAT 2027: qué cambió con las providencias 00093 y 00084",
    h1: "Facturación digital y máquina fiscal en Venezuela hacia 2027: providencias 00084 y 00093",
    description:
      "Qué pasó con la homologación de software (SNAT/2026/00084) y cómo funciona la libre elección entre facturación digital y máquina fiscal rumbo a 2027 (Providencia SNAT/2026/00093).",
    published: "2026-12-22",
    updated: "2026-12-22",
    minutes: 5,
    author: "Equipo Cuadre",
    tags: ["Facturación Digital", "SENIAT 2027", "Providencia 00093", "Providencia 00084"],
    intro:
      "Durante 2025 y parte de 2026 hubo mucha confusión entre empresas y contadores sobre la supuesta obligación de homologar sistemas administrativos. Las providencias publicadas por el SENIAT en el segundo semestre de 2026 aclararon el panorama rumbo a 2027.",
    sections: [
      {
        h2: "Adiós a la homologación obligatoria de software (Providencia SNAT/2026/00084)",
        paragraphs: [
          "Publicada en Gaceta Oficial N° 43.435, la Providencia SNAT/2026/00084 derogó expresamente la Providencia SNAT/2024/000121. Con ello quedó sin efecto el régimen de certificación y homologación obligatoria de programas informáticos administrativos ante el SENIAT.",
        ],
      },
      {
        h2: "Libre elección entre medios digitales y máquina fiscal (Providencia SNAT/2026/00093)",
        bullets: [
          "La Providencia SNAT/2026/00093 (Gaceta Oficial N° 43.484, con entrada en vigencia plena programada hacia abril de 2027) reordena los medios de emisión y permite al contribuyente elegir entre máquina fiscal tradicional o emisión por medios digitales.",
          "Los talonarios físicos impresos pasan a quedar acotados específicamente para situaciones de contingencia por fallas eléctricas o de sistema.",
          "En comercio electrónico y emisión digital se mantienen vigentes los requisitos formales de la Providencia SNAT/2024/000102 a través de imprentas digitales autorizadas.",
        ],
      },
      {
        h2: "Qué debes revisar al contabilizar facturas de tus clientes",
        paragraphs: [
          "Aunque cambie el medio de emisión (digital, máquina fiscal o forma libre autorizada), toda factura que respalde gasto o crédito fiscal debe conservar los datos esenciales de emisor, comprador, RIF, número de control, base imponible, IVA discriminado y tasa BCV cuando aplique.",
        ],
        html: `<p>Puedes repasar los campos obligatorios en <a class="font-bold text-primary underline underline-offset-4" href="/blog/factura-fiscal-venezuela-requisitos/">requisitos de una factura fiscal válida</a> y ver cómo centralizar tus comprobantes desde <a class="font-bold text-primary underline underline-offset-4" href="/modulos/facturacion-pagos/">Facturación y Pagos en Cuadre</a>.</p>`,
      },
    ],
    moduleSlug: "facturacion-pagos",
    moduleLabel: "Facturación y Pagos",
    closing:
      "Conocer las providencias 00084 y 00093 te permite asesorar a tus clientes con criterio actualizado y evitar gastos innecesarios en trámites derogados.",
    related: [
      "cambios-seniat-2027-contribuyentes-especiales-rif-reforma-tributaria",
      "factura-fiscal-venezuela-requisitos",
      "cerrar-mes-10-empresas-sin-excel",
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("es-VE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(y, m - 1, d)));
}
