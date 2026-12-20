// ==========================================================================
// BLOG — Guías para contadores en Venezuela
// Para añadir un artículo: agrega un objeto al arreglo `posts`, y agrega su
// URL (/blog/<slug>/) a public/sitemap.xml. Nada más.
//
// Criterio editorial: contenido práctico y duradero. NO se citan alícuotas,
// fechas de vencimiento ni montos, porque la normativa tributaria venezolana
// cambia con frecuencia; se explica el método y se remite a la norma vigente.
// ==========================================================================

export interface BlogSection {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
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
  intro: string;
  sections: BlogSection[];
  /** Módulo relacionado: se enlaza dentro del artículo */
  moduleSlug: string;
  moduleLabel: string;
  closing: string;
}

export const BLOG_DISCLAIMER =
  "Contenido informativo y de carácter general: no constituye asesoría legal ni tributaria. La normativa venezolana cambia con frecuencia, así que verifica siempre la norma vigente y el criterio de tu cliente antes de aplicarla.";

export const posts: BlogPost[] = [
  {
    slug: "checklist-cierre-contable-mensual-venezuela",
    title: "Checklist de cierre contable mensual en Venezuela",
    h1: "Checklist de cierre contable mensual para contadores en Venezuela",
    description:
      "Lista práctica para cerrar el mes contable de tus clientes en Venezuela: conciliaciones, tasa BCV, libros fiscales, retenciones, nómina y estados financieros.",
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
      },
      {
        h2: "3. Cuadra los libros fiscales contra la contabilidad",
        paragraphs: [
          "Antes de preparar cualquier declaración, el Libro de Ventas y el Libro de Compras deben coincidir con los saldos contables de ventas, compras y crédito o débito fiscal. Las diferencias que se descubren después de declarar cuestan mucho más que las que se corrigen antes.",
        ],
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
      },
    ],
    moduleSlug: "tasas-bcv-multimoneda",
    moduleLabel: "Tasas BCV y Multimoneda",
    closing:
      "Una tasa bien documentada es la mejor defensa ante cualquier revisión.",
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
  },
  {
    slug: "nomina-venezuela-que-debe-calcular-tu-sistema",
    title: "Nómina en Venezuela: qué debe calcular tu sistema",
    h1: "Nómina en Venezuela: qué debe calcular tu sistema para cumplir la ley",
    description:
      "Conceptos que debe cubrir un sistema de nómina en Venezuela: LOTTT, IVSS, FAOV, INCES, LOPCYMAT, prestaciones sociales, utilidades, vacaciones y liquidaciones.",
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
