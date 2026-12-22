# 🚀 Roadmap SEO 90 días — Cuadre Sistema Contable

**Fecha de inicio:** diciembre 2026 · **Horizonte:** 90 días · **Objetivo de negocio:** vender suscripciones del software a contadores y despachos de Venezuela.

Este documento está organizado para que ejecutes en orden: primero las mejoras técnicas (semanas 1–2), luego la autoridad local (semanas 3–4), después el contenido (meses 2–3). Todo el texto que necesitas copiar y pegar está dentro, en el formato exacto de tu código (`blog.ts`, `niches.ts`, `data.ts`).

---

## Índice

1. [Dónde estás hoy (diagnóstico)](#1-dónde-estás-hoy-diagnóstico)
2. [Las 8 mejoras a tu web — con código exacto](#2-las-8-mejoras-a-tu-web--con-código-exacto)
3. [Perfil de Google Business — paso a paso](#3-perfil-de-google-business--paso-a-paso)
4. [Backlinks y directorios — lista y plantillas](#4-backlinks-y-directorios--lista-y-plantillas)
5. [Posts nuevos mes 1 — 2 posts completos listos para `blog.ts`](#5-posts-nuevos-mes-1--2-posts-completos-listos-para-blogts)
6. [Calendario editorial mes 2 — 8 briefs completos](#6-calendario-editorial-mes-2--8-briefs-completos)
7. [Página comparativa nueva — contenido completo](#7-página-comparativa-nueva--contenido-completo)
8. [Calculadora de prestaciones sociales — spec + contenido](#8-calculadora-de-prestaciones-sociales--spec--contenido)
9. [Nuevas páginas /para/ — 3 nichos completos para `niches.ts`](#9-nuevas-páginas-para--3-nichos-completos-para-nichests)
10. [FAQ nuevas para la portada — formato `data.ts`](#10-faq-nuevas-para-la-portada--formato-datats)
11. [Mes 3: reseñas, casos de éxito, YouTube y prensa](#11-mes-3-reseñas-casos-de-éxito-youtube-y-prensa)
12. [KPIs y rutina de medición](#12-kpis-y-rutina-de-medición)
13. [Checklist resumido](#13-checklist-resumido)

---

## 1. Dónde estás hoy (diagnóstico)

Lo que dicen tus datos de Search Console y la SERP real (diciembre 2026):

| Señal | Dato | Lectura |
|---|---|---|
| Indexación | Sitio indexado; el blog aparece en resultados "hace 1 día" | ✅ Google ya te rastrea y confía |
| Tráfico 24 h | 4 clics · 10 impresiones · CTR 40 % · posición media 9 | Normal para sitio nuevo, el techo está en las impresiones |
| Marca "cuadre contable" | Posición 12,4 | ❌ **Tu problema más grave**: hay colisiones de nombre (cuadre.io, cuadre-sc.com) y tu dominio es un subdominio de Vercel |
| Páginas internas | Módulo IGTF pos. **2** · ajuste por inflación pos. **3** · estados financieros pos. **4** · declaración IVA pos. **5** · validar RIF y planilla ARC pos. **6** · nube vs escritorio pos. **7** | 🔥 Contenido bueno esperando autoridad: sube con enlaces y dominio propio |
| SERP "sistema contable venezuela" | Ads: wink-pos, taskia, sgtcontable, tucontabilidadenlinea. Orgánico: Alegra, ERP-EasyPlus, MicroTech — **y tu blog** | Ya compites en orgánico; los demás compran posición con Ads |

**Conclusión:** tu web está técnicamente mejor que la de casi todos tus competidores locales. Lo que falta es (1) dominio propio con autoridad acumulable, (2) enlaces entrantes, (3) dominar la búsqueda de tu propia marca, (4) volumen de contenido. Este roadmap ataca los cuatro en orden de impacto.

**Expectativa honesta:** ser el #1 en *todas* las búsquedas no es realista (Alegra lleva años de autoridad). Ser el #1 o top 3 en Venezuela en las búsquedas que **venden** (sistema contable para contadores/despachos, SENIAT, IGTF, comparativas) sí es alcanzable en 3–6 meses con este plan, porque tus competidores directos tienen contenido más débil y dominios tan jóvenes como el tuyo.

---

## 2. Las 8 mejoras a tu web — con código exacto

Todas apuntan a archivos que ya existen en tu repo. Resumen de prioridad:

| # | Mejora | Impacto | Esfuerzo | Archivo |
|---|---|---|---|---|
| 2.1 | Dominio propio + redirección 301 | 🔴 Crítico | 1 h | `src/utils/site.ts`, `public/sitemap.xml`, `public/robots.txt`, `vercel.json` |
| 2.2 | H1 de la portada con keyword | 🟠 Alto | 5 min | `src/components/sections/Hero.astro` |
| 2.3 | H1 de /precios y title de /videos | 🟠 Alto | 10 min | `src/pages/precios.astro`, `src/pages/videos.astro` |
| 2.4 | `sameAs` completo en el schema | 🟠 Alto | 5 min | `src/layouts/Layout.astro` |
| 2.5 | `VideoObject` en /videos | 🟡 Medio | 30 min | `src/pages/videos.astro` |
| 2.6 | GA4 + eventos de conversión | 🟠 Alto | 30 min | `src/layouts/Layout.astro` |
| 2.7 | Microsoft Clarity (grabaciones gratis) | 🟡 Medio | 10 min | `src/layouts/Layout.astro` |
| 2.8 | Demo de Render free → plan pago | 🟡 Medio | 10 min | externo (Render) |

### 2.1 Dominio propio + migración (la mejora más importante)

**Por qué:** en `vercel.app` no acumulas autoridad propia, el usuario desconfía al momento de pagar, y Google puede mostrar resultados de `cuadre.io` (fintech de Colombia) y `cuadre-sc.com` (un sistema contable gratuito que también se llama "Cuadre") por encima de ti en TU búsqueda de marca. Un dominio exacto como **cuadrecontable.com** resuelve los tres problemas de golpe.

**Paso a paso:**

- [ ] **1.** Compra el dominio. Verifiqué por DNS que estos **no resuelven** (probablemente libres — confírmalos en el registrador antes de pagar): `cuadrecontable.com` (recomendado), `cuadrecontable.com.ve` (compra el segundo, defensivo, vía NIC.VE). Alternativas si estuvieran ocupados: `cuadrenube.com`, `cuadresistema.com`.
- [ ] **2.** En Vercel: tu proyecto → **Settings → Domains → Add** → agrega `cuadrecontable.com` y `www.cuadrecontable.com`. Configura en tu registrador los DNS que Vercel te indique (A `76.76.21.21` o CNAME `cname.vercel-dns.com`). Marca el dominio nuevo como **Primary**.
- [ ] **3.** Crea `vercel.json` en la raíz del repo para redirigir el subdominio viejo al nuevo (301 permanente):

```json
{
  "redirects": [
    {
      "source": "/(.*)",
      "has": [{ "type": "host", "value": "cuadrecontable.vercel.app" }],
      "destination": "https://cuadrecontable.com/:1*",
      "permanent": true
    }
  ]
}
```

- [ ] **4.** Cambia una sola línea en `src/utils/site.ts`:

```ts
url: "https://cuadrecontable.com",
```

- [ ] **5.** Actualiza las URLs del sitemap y robots.txt (un solo comando desde la raíz del proyecto):

```bash
sed -i 's|https://cuadrecontable.vercel.app|https://cuadrecontable.com|g' public/sitemap.xml public/robots.txt
```

- [ ] **6.** Recompila y verifica en producción: abre el sitio viejo → debe redirigir al nuevo con código 301; revisa `https://cuadrecontable.com/sitemap.xml` y `/robots.txt`.
- [ ] **7.** Search Console: crea la propiedad del nuevo dominio (recomendado: propiedad de **Dominio** con DNS), envía el sitemap nuevo, y usa la herramienta **Cambiar de dirección** si Google la ofrece para tu caso (de lo contrario, los 301 + sitemap hacen el trabajo; mantén los 301 al menos 6 meses).
- [ ] **8.** Actualiza en todos lados donde aparezca la URL: Perfil de Google Business, bio de TikTok, plantilla de WhatsApp, firmas de correo, el demo si enlaza al sitio.

### 2.2 H1 de la portada con la palabra clave

El H1 actual — *"Cierra el mes de todos tus clientes en horas, no en semanas."* — es muy vendedor pero no dice a Google de qué eres. Reemplaza el texto del `<h1>` en `src/components/sections/Hero.astro` por:

```html
<h1 data-split>El sistema contable en la nube que cierra el mes de todos tus clientes en horas</h1>
```

- Conserva el gancho comercial y agrega la keyword exacta ("sistema contable en la nube").
- El atributo `data-split` de tu animación sigue funcionando; **revisa el texto en móvil** (es más largo, verifica que no desborde ni deje una palabra sola en línea).

### 2.3 H1 de /precios y title de /videos

En `src/pages/precios.astro`, el H1 actual — *"Precios claros, todo incluido"* — déjalo así:

```html
<h1>Precios del sistema contable Cuadre: todo incluido</h1>
```

El title de /precios ya está bien ("Precios del Plan Nube Cuadre | Sistema Contable para Venezuela"), no lo toques.

En `src/pages/videos.astro`, usa:

- **title:** `Videos y tutoriales del sistema contable Cuadre`
- **H1:** `Tutoriales del sistema contable Cuadre: guías SENIAT y contabilidad en video`
- **description:** `Aprende a usar Cuadre paso a paso: declaraciones SENIAT, ajuste por inflación, nómina LOTTT y cierre contable, explicados en video.`

### 2.4 `sameAs` completo en el schema Organization

Google usa `sameAs` para conectar tu marca con tus perfiles sociales y consolidar la entidad "Cuadre Contable". En `src/layouts/Layout.astro`, reemplaza la línea del `sameAs`:

```ts
// ANTES
sameAs: [SITE.tiktokUrl],

// DESPUÉS (deja solo las redes que realmente crees)
sameAs: [
  SITE.tiktokUrl,
  "https://www.youtube.com/@cuadrecontable",
  "https://www.instagram.com/cuadrecontable",
  "https://www.linkedin.com/company/cuadrecontable",
],
```

Crea esos perfiles ya con el mismo nombre de usuario (`@cuadrecontable`), foto y descripción idénticas en todos: la consistencia ayuda a Google a consolidar tu entidad de marca frente a cuadre.io y cuadre-sc.com.

### 2.5 `VideoObject` en /videos

Si los videos están en YouTube, agrega al frontmatter de `src/pages/videos.astro` (adapta los nombres de campos a tu estructura de datos):

```ts
const videoJsonLd = videos.map((v) => ({
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: v.title,
  description: v.description,
  thumbnailUrl: SITE.url + v.thumbPath,
  uploadDate: v.date, // ISO, ej: "2026-12-15"
  embedUrl: v.youtubeUrl,
  inLanguage: "es-VE",
  publisher: {
    "@type": "Organization",
    name: SITE.legalName,
    logo: { "@type": "ImageObject", url: `${SITE.url}/images/logoicononuevo.png` },
  },
}));
```

y pásalo en el `jsonLd={[videoJsonLd]}` del `<Layout>`. Con eso tus tutoriales pueden aparecer en el carrusel de Videos de Google — la SERP que capturaste mostró un video de un tercero: ese espacio es tuyo.

### 2.6 GA4 + eventos de conversión

No tienes ninguna analítica instalada. Sin esto no puedes saber si el SEO vende. En `src/layouts/Layout.astro`, dentro del `<head>`:

```html
<!-- GA4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');

  // Eventos de conversión
  document.addEventListener('click', (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest('a[href*="wa.me"]')) gtag('event', 'click_whatsapp');
    if (t?.closest('a[href*="onrender.com"], [data-demo-link]')) gtag('event', 'click_demo');
    if (t?.closest('a[href*="calendly"], a[href*="contacts"]')) gtag('event', 'click_contacto');
  });
</script>
```

Crea la propiedad en analytics.google.com, reemplaza `G-XXXXXXXXXX` por tu ID real, y marca `click_whatsapp` y `click_demo` como eventos clave (conversiones). Así el objetivo de GA4 será "demo abierto" o "WhatsApp iniciado", que es tu venta.

### 2.7 Microsoft Clarity

Gratis, sin límite, grabaciones y mapas de calor. Crea el proyecto en clarity.microsoft.com y agrega en el `<head>`:

```html
<script>
  (function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
  })(window, document, "clarity", "script", "TU_ID_CLARITY");
</script>
```

Úsalo para ver dónde abandonan los usuarios antes del clic al demo: cada punto de fuga corregido multiplica lo que el SEO te traiga.

### 2.8 El demo (Render free)

Tu demo vive en un plan gratuito de Render (`cuadre-x1du.onrender.com`): se duerme y tarda hasta un minuto en despertar. El demo **es** tu momento de venta; un minuto de pantalla blanca mata la conversión y no lo vas a ver en la analítica porque el usuario se va antes del evento.

- [ ] Sube el servicio a un plan con "always on" (o configura un cron gratuito que le haga ping cada 10 minutos).
- [ ] Un pánico menos: si el demo cae, el botón debe avisar ("demo reiniciando, intenta en 1 minuto") en vez de no hacer nada.

### Nota menor: `compressHTML: false`

Lo desactivaste por un bug de espacios con `<strong>`. El HTML fuente pesa 309 KB (211 SVG inline + 3 imágenes en base64), pero Vercel lo sirve comprimido en la red, así que **no es urgente**. Cuando tengas tiempo: vuelve a activar `compressHTML: true` y corrige el problema de espacios con CSS (`white-space: pre-wrap` en el contenedor afectado o espacio con `&nbsp;` controlado), no desactivando la compresión global.

---

## 3. Perfil de Google Business — paso a paso

Ya lo creaste; ahora hay que convertirlo en una fuente de llamadas y en la señal local más fuerte que tienes. Los tags geo del código no afectan a Google: lo que lo afecta es el perfil completo, las reseñas y la actividad.

- [ ] **Nombre:** `Cuadre Contable` (sin keyword apilada — "sistema contable Cuadre" puede activar suspensión por spam; la keyword ya la ganas con la descripción).
- [ ] **Categoría principal:** `Empresa de software` (o "Compañía de software"). Categoría secundaria: `Servicio de diseño de páginas web` no; mejor solo una, limpia.
- [ ] **Descripción (750 caracteres):** usa el texto exacto de tu `SITE.tagline` más una frase final con llamado. Ejemplo:

> Cuadre es un sistema contable y tributario en la nube para contadores y despachos de Venezuela. Lleva la contabilidad bajo normas VEN-NIF, prepara tus declaraciones del SENIAT (IVA, ISLR, IGTF), calcula nómina según la LOTTT y maneja ajuste por inflación, todo con empresas y usuarios ilimitados por una sola mensualidad. Funciona desde el navegador, con tasa BCV automática, respaldos diarios y soporte en español por WhatsApp. Solicita tu demo gratis.

- [ ] **Área de servicio:** Venezuela + las principales ciudades (Caracas, Valencia, Maracay, Maracaibo, Barquisimeto). No necesitas dirección pública si trabajas 100 % en línea: elige "ocultar dirección" y marca áreas atendidas.
- [ ] **Horario:** siempre abierto (SaaS).
- [ ] **Sitio web:** el dominio nuevo, no el de Vercel. **Link de cita:** WhatsApp con mensaje prellenado (ya lo tienes en `waLink()`).
- [ ] **Fotos (mínimo 6):** logo, capturas del dashboard, captura del libro de compras/ventas, captura de la declaración de IVA, foto del equipo o fundador, imagen de portada con el valor.
- [ ] **Productos/Servicios:** crea 4 fichas: "Sistema contable en la nube", "Declaraciones SENIAT", "Nómina LOTTT", "Plan para despachos (empresas ilimitadas)". Cada una con foto y enlace a la página correspondiente.
- [ ] **Sección de preguntas (Q&A):** publica tú mismo 3 preguntas con sus respuestas (Google permite preguntar y responder desde cuentas distintas):

  - **P:** ¿Cuadre sirve para llevar la contabilidad de varias empresas? — **R:** Sí, con una sola cuenta administras empresas y usuarios ilimitados por una misma mensualidad.
  - **P:** ¿Funciona en Venezuela con la tasa BCV? — **R:** Sí, la tasa BCV se sincroniza automáticamente y el sistema maneja contabilidad multimoneda y ajuste por inflación.
  - **P:** ¿Es necesario instalar algo? — **R:** No, es 100 % en la nube: funciona desde cualquier navegador con respaldos diarios automáticos.

- [ ] **Publicaciones semanales:** cada lunes publica 1 post del perfil (150–250 palabras): un consejo contable + captura + enlace al artículo o módulo relacionado. Esto mantiene el perfil vivo y le da señales de frescura.
- [ ] **Reseñas:** objetivo 15 reseñas en 90 días (plantilla de mensaje en la sección 11.1). Responde todas, en menos de 48 h, citando el tema que el cliente menciona.

**KPI del perfil:** al día 90, búsquedas directas de marca + llamadas/WhatsApp desde el perfil ≥ 20/mes.

---

## 4. Backlinks y directorios — lista y plantillas

Tu contenido ya posiciona (pos. 2–7) pero recibe 1–2 impresiones al día: es el síntoma exacto de "buen contenido, dominio sin autoridad". Con 25–30 enlaces de calidad en 90 días, esas posiciones 2–7 se convierten en clics.

### 4.1 Perfiles con enlace (semana 3) — todos con el mismo NAP (nombre, URL, descripción)

| Plataforma | Qué pide | Nota |
|---|---|---|
| Product Hunt | Lanzamiento con tagline y capturas | Programa el "launch" para el día del anuncio de tu versión nueva |
| AlternativeTo | Ficha de app + alternativas | Regístrate también como "alternativa a Saint", "alternativa a Alegra", "alternativa a Excel contable" — ese es su SEO |
| Capterra / GetApp / G2 (grupo Gartner) | Ficha, capturas, reseñas | Las reseñas aquí también alimentan tu conversión |
| SaaSHub | Ficha simple | Rápido, 10 minutos |
| LinkedIn | Página de empresa | Enlace + publicar el contenido del blog como artículos |
| Trustpilot | Perfil empresa | Opcional pero refuerza confianza |
| Reddit/HackerNews | No enlaces directos de promo | Solo si hay historia real ("construí un sistema contable para Venezuela") — en r2/r Venezuela o r/contabilidad responde preguntas con valor y tu link en el perfil |

### 4.2 Directorios y entidades venezolanas (semanas 3–6)

- [ ] Cámaras de comercio regionales (Caracas, Valencia, Maracaibo): afíliate como empresa tecnológica — la mayoría publica directorio de afiliados con enlace.
- [ ] Colegios y federaciones de contadores (FCCPV y colegios regionales): oferta una charla gratuita o convenio de descuento para agremiados; suelen enlazar a los aliados en su web y newsletter.
- [ ] Directorios de software y de pymes venezolanas: busca "directorio software Venezuela", "directorio pymes Venezuela" y regístrate en los 5 primeros resultados reales.
- [ ] Universidades con carrera de contaduría (UCV, UCAB, LUZ, UPEL...): ofrece una charla gratuita de "contabilidad en la nube" a estudiantes y profesores — enlace desde la web de la escuela + tu primer pipeline de talento y usuarios.
- [ ] Medios y blogs contables de Venezuela: escribe un artículo invitado ("Cómo la nube cambió el cierre contable en Venezuela") con tu enlace en la bio.

### 4.3 Plantilla de contacto para artículos invitados

> **Asunto:** Artículo invitado para tu blog — contabilidad en la nube en Venezuela
>
> Hola [nombre], soy [tu nombre], fundador de Cuadre, un sistema contable en la nube para Venezuela. Escribo tu blog [nombre del blog] y me gustaría enviarte un artículo completo y listo para publicar (sin costo, sin promo agresiva) sobre un tema que le sirve a tu audiencia. Temas posibles: "Cómo cerrar el mes de 10 empresas sin morir en Excel", "Qué debe calcular una nómina venezolana según la LOTTT" o "Ajuste por inflación: errores comunes de los despachos". ¿Te interesa? Te envío el borrador esta semana si me confirmas.

### 4.4 Colaboraciones TikTok (tu canal ya existe)

- [ ] Identifica 5 cuentas venezolanas de contabilidad/tax con 5k–50k seguidores.
- [ ] Propón: "te doy acceso completo a Cuadre por X meses y hacemos un video juntos probando el sistema; tú ganas contenido nuevo, yo un video con enlace a mi blog".
- [ ] Pide que el enlace del video apunte al artículo correspondiente de tu blog (no a la home): así el enlace apunta a contenido y Google lo valora más.

**Meta de la sección 4: 25+ enlaces al día 90** (10 directorios + 5 medios/blogs + 5 colaboraciones + 3 cámaras/colegios + 2 universidades/otros).

---

## 5. Posts nuevos mes 1 — 2 posts completos listos para `blog.ts`

Estos dos artículos responden literalmente las dos preguntas que Google muestra en "Más preguntas" para tu nicho (las viste en tu captura de la SERP). Están escritos en el **formato exacto de tu interfaz `BlogPost`** y respetan tu criterio editorial (no se citan alícuotas ni fechas que cambian: se explica el método y se remite a la norma vigente).

**Cómo publicarlos:** pega cada objeto al final del arreglo `posts` en `src/utils/blog.ts` y añade sus URLs (`/blog/<slug>/`) a `public/sitemap.xml` con `lastmod` del día de publicación (tu propio archivo ya lo documenta en su encabezado).

### 5.1 Post #1 — responde "¿Qué sistema puedo usar para llevar la contabilidad de mi negocio?"

```ts
{
  slug: "que-sistema-usar-contabilidad-negocio-venezuela",
  title: "¿Qué sistema puedo usar para llevar la contabilidad de mi negocio?",
  h1: "¿Qué sistema puedo usar para llevar la contabilidad de tu negocio en Venezuela?",
  description:
    "Excel, software de escritorio o contabilidad en la nube: qué opción te conviene según tu negocio en Venezuela y qué debe cumplir cualquier sistema que consideres.",
  published: "2026-12-29",
  updated: "2026-12-29",
  minutes: 6,
  tags: ["elección de software", "pymes", "contabilidad general"],
  intro:
    "Es la pregunta que más nos llega por WhatsApp, y la honesta es: depende de tu volumen de operaciones y de quién lleva la contabilidad. Pero la respuesta corta tiene reglas claras en Venezuela: en cuanto tu negocio factura en divisas, cobra IGTF o tienes más de una empresa, Excel deja de ser una opción y la conversación real es entre software de escritorio y software en la nube. Aquí te explicamos cada camino, sus costos ocultos y las 7 preguntas que resuelven la decisión.",
  sections: [
    {
      h2: "La respuesta corta",
      paragraphs: [
        "Si tu negocio tiene pocas operaciones al mes y la contabilidad la lleva un asesor externo con sus propias herramientas, Excel puede seguir funcionando un tiempo más. Si administras varias empresas, necesitas libros fiscales ordenados cada mes o trabajas con multimoneda, necesitas un sistema: la pregunta pasa a ser cuál.",
        "El contexto venezolano aprieta más rápido que en otros países: la tasa BCV cambia a diario, el IGTF aplica a los pagos en divisas, el ajuste por inflación obliga a reexpresar cifras y el SENIAT exige libros y formatos concretos. Un sistema que no resuelva esas cuatro cosas te va a devolver al Excel, solo que ahora pagando.",
      ],
    },
    {
      h2: "Opción 1: Excel y planillas",
      paragraphs: [
        "Excel es donde todos empezamos, y para un negocio de un solo dueño con pocas facturas al mes puede ser suficiente para llevar ingresos y gastos ordenados. Es gratis, no requiere aprendizaje técnico y tu asesor externo probablemente ya tiene sus plantillas armadas.",
        "El problema aparece cuando el negocio crece: las fórmulas dependen de quien las escribió, no hay control de partida doble, cada ajuste de tasa BCV hay que buscarlo y pegarlo a mano, y un error de arrastre puede costarte un cierre completo. Además, si trabajas con clientes (como despacho), duplicar planillas por cada empresa se vuelve inviable: es la razón número uno por la que los despachos migran a un sistema.",
      ],
    },
    {
      h2: "Opción 2: software de escritorio",
      paragraphs: [
        "Los sistemas de escritorio dominaron el mercado venezolano durante décadas y siguen siendo muy usados: Saint, Profit Plus, Gálac y MicroTech son nombres que casi cualquier contador venezolano ha usado o visto usar. Su punto fuerte es la profundidad funcional: módulos de inventario, facturación, nómina y contabilidad en un solo paquete local.",
        "A la hora de evaluarlos, pregúntate tres cosas: cómo se licencia (muchos cobran por empresa o por computadora, lo que encarece a un despacho con cartera de clientes), cómo manejan el ajuste por inflación según la versión que compres, y qué tan cómodo te resulta el respaldo: en escritorio, el backup depende de la disciplina de la oficina. Si tu PC principal falla, tu contabilidad va con ella.",
      ],
    },
    {
      h2: "Opción 3: contabilidad en la nube",
      paragraphs: [
        "La nube es la opción que más crece en Venezuela y la que mejor encaja con la realidad del país: acceso desde cualquier navegador, cálculo multimoneda con tasa BCV, respaldos automáticos y colaboración en tiempo real entre socios, auxiliares y el contador externo. Hay una generación nueva de plataformas venezolanas (Cuadre entre ellas) construidas específicamente para las obligaciones fiscales locales.",
        "Antes de elegir una plataforma en la nube, verifica su profundidad venezolana, no solo que sea bonita: ¿genera los libros y formatos que el SENIAT pide? ¿Maneja retenciones y sus planillas? ¿Calcula IGTF? ¿Aplica el ajuste por inflación bajo las normas venezolanas? ¿Cobra por empresa o permite cartera ilimitada? Las respuestas separan a un sistema hecho para Venezuela de un sistema genérico traducido.",
      ],
    },
    {
      h2: "Las 7 preguntas que resuelven la decisión",
      bullets: [
        "¿Cuántas empresas necesito administrar hoy y el año que viene? Si la respuesta es 'varias', prioriza sistemas con empresas ilimitadas.",
        "¿El sistema calcula la tasa BCV automáticamente o tendré que actualizarla a mano cada día?",
        "¿Genera los libros de compras y ventas, las retenciones y los formatos que pide el SENIAT?",
        "¿Calcula nómina según la LOTTT, con prestaciones, vacaciones y utilidades?",
        "¿Aplica el ajuste por inflación bajo las normas venezolanas vigentes?",
        "¿Dónde están mis datos y quién los respalda? Pide ver cómo funcionan los respaldos, no te conformes con que 'están en la nube'.",
        "¿Cuánto cuesta crecer? Revisa el precio por empresa y por usuario adicional: ahí es donde muchos sistemas baratos se encarecen.",
      ],
    },
    {
      h2: "Errores comunes al elegir sistema",
      bullets: [
        "Elegir solo por precio: un sistema que no calcula el ajuste por inflación te costará más en horas de trabajo que la diferencia de suscripción.",
        "No probar con tus datos reales: exige una prueba o demo con tus propias cifras antes de pagar nada.",
        "Ignorar a quien lleva la contabilidad: si tu asesor externo no puede entrar al sistema, tendrás dos contabilidades, y las dos estarán mal.",
        "Comprar módulos que no usas: empieza por lo que necesitas (contabilidad y fiscal) y crece a nómina o inventario cuando corresponda.",
      ],
    },
  ],
  moduleSlug: "contabilidad-general",
  moduleLabel: "Contabilidad General VEN-NIF",
  closing:
    "Cualquiera que sea el camino que elijas, la prueba real es cerrar un mes completo con tus datos antes de decidir. En Cuadre puedes entrar al demo en línea con un clic y ver el sistema funcionando con casos venezolanos: libros, declaraciones y nómina. Si al probarlo surge una duda, el soporte por WhatsApp responde el mismo día.",
  related: [
    "sistema-contable-nube-o-escritorio-venezuela",
    "software-contable-venezuela-cuanto-cuesta-como-elegir",
    "checklist-cierre-contable-mensual-venezuela",
  ],
},
```

### 5.2 Post #2 — responde "¿Cuáles son los sistemas contables más usados?"

```ts
{
  slug: "sistemas-contables-mas-usados-venezuela-2027",
  title: "Sistemas contables más usados en Venezuela (2027)",
  h1: "Los sistemas contables más usados en Venezuela y cuál te conviene a ti",
  description:
    "Panorama real de los sistemas contables que se usan en Venezuela: los clásicos de escritorio, las plataformas en la nube y el Excel que todos tuvimos. Fortalezas de cada uno y cómo elegir según tu caso.",
  published: "2027-01-05",
  updated: "2027-01-05",
  minutes: 7,
  tags: ["comparativas", "software contable", "pymes"],
  intro:
    "No existen cifras oficiales de cuota de mercado, pero hay nombres que cualquier contador venezolano reconoce en la primera conversación con un cliente: Saint, Profit, Gálac, MicroTech, Alegra, y una generación nueva de sistemas en la nube hechos para Venezuela. Este artículo recorre cada categoría con honestidad —qué hacen bien y qué debes mirar con lupa— y termina con una tabla de 'qué sistema te conviene según tu caso', para que la decisión no sea una caja negra.",
  sections: [
    {
      h2: "Los clásicos de escritorio: Saint, Profit Plus, Gálac y MicroTech",
      paragraphs: [
        "Durante décadas, la contabilidad venezolana se llevó en sistemas instalados en la computadora de la oficina. Son soluciones completas: contabilidad, inventario, facturación y nómina en un mismo paquete, con una base de usuarios enorme y despachos enteros formados en ellos.",
        "Sus puntos fuertes son la profundidad funcional y la experiencia acumulada: para una industria con inventario complejo, un ERP local bien configurado es una herramienta seria. Lo que debes evaluar con lupa es su modelo de licencias (habitualmente por empresa o por equipo, lo que encarece la cartera de un despacho), la dependencia de la computadora principal para los respaldos, y qué tan al día está el ajuste por inflación en la versión que te ofrecen.",
      ],
    },
    {
      h2: "La plataforma regional en la nube: Alegra",
      paragraphs: [
        "Alegra es la marca de contabilidad en la nube más conocida de la región y en Venezuela tiene página y propuesta propias: contabilidad, facturación e inventario multimoneda, con prueba gratuita y una marca que genera confianza de inmediato.",
        "Si tu operación es facturación y contabilidad general, es una opción razonable. Donde la conversación cambia es en la profundidad fiscal venezolana: retenciones con sus planillas, IGTF, ajuste por inflación bajo las normas venezolanas y la lógica de un despacho que lleva veinte clientes. Su diseño regional atiende a muchos países, y las particularidades venezolanas no siempre están en el centro del producto. Verifica esas funciones concretas antes de decidir.",
      ],
    },
    {
      h2: "La generación venezolana en la nube: EasyPlus, KlaroConta, Kontax Pro, Cachicamo y Cuadre",
      paragraphs: [
        "En los últimos años apareció una ola de sistemas venezolanos nativos en la nube, cada uno con un enfoque distinto. ERP-EasyPlus apunta a pymes y contadores con un paquete administrativo-contable económico. KlaroConta se concentra en contabilidad simple multimoneda con tasa BCV. Kontax Pro propone automatizar la parte fiscal con inteligencia artificial, leyendo documentos para clasificarlos. Cachicamo ofrece una plataforma amplia que incluye facturación fiscal, nómina bajo LOTTT y contabilidad VEN-NIF.",
        "Cuadre nace de la frustración del despacho contable venezolano: llevar muchas empresas en Excel o pagar licencia por cada RIF. Por eso su apuesta es distinta: contabilidad VEN-NIF, tributación SENIAT con retenciones y planillas, IGTF, nómina según la ley, ajuste por inflación y tasa BCV automática, todo con empresas y usuarios ilimitados por una sola mensualidad y soporte por WhatsApp en español venezolano.",
        "La regla para evaluar cualquier plataforma de esta generación (incluida la nuestra) es la misma: pide una demo con datos reales de tus clientes y revisa el cierre completo, no la pantalla de bienvenida. La diferencia entre los sistemas de esta lista está en los detalles del cierre mensual.",
      ],
    },
    {
      h2: "Excel: el sistema que todos usamos alguna vez",
      paragraphs: [
        "Sería deshonesto hacer esta lista sin Excel: sigue siendo el sistema más universal del país, porque es gratis, flexible y todos lo sabemos usar. Para registrar ingresos y gastos de un negocio pequeño sigue siendo viable.",
        "Pero en contabilidad, Excel es el punto de partida, no el destino: sin partida doble validada, sin tasa BCV automática, sin libros fiscales y sin respaldo profesional, cada mes que pasa aumenta el costo oculto en horas de trabajo y en riesgo de errores. La mayoría de los usuarios que migran a un sistema lo hacen por cansancio, no por convicción técnica.",
      ],
    },
    {
      h2: "Qué sistema te conviene según tu caso",
      html: "<table><thead><tr><th>Tu caso</th><th>Lo que necesitas</th><th>Qué mirar primero</th></tr></thead><tbody><tr><td>Negocio propio, una empresa, pocas operaciones</td><td>Orden básico de ingresos/gastos y declaraciones</td><td>Costo total y facilidad de uso; la nube simple basta</td></tr><tr><td>Despacho o contador con cartera de clientes</td><td>Multiempresa, roles por usuario, bitácora y cierre rápido</td><td>Que no cobre por empresa; verifica libros y retenciones SENIAT</td></tr><tr><td>Comercio con inventario y ventas en divisas</td><td>Facturación fiscal, inventario, IGTF y multimoneda</td><td>Integración facturación-contabilidad con tasa BCV automática</td></tr><tr><td>Industria con inventario complejo</td><td>ERP profundo, producción y almacenes</td><td>ERP local de escritorio bien implementado, o híbrido con nube</td></tr></tbody></table>",
    },
    {
      h2: "Cómo migrar de un sistema a otro sin sufrir",
      bullets: [
        "Exporta el plan de cuentas y los saldos al último cierre antes de cambiar: ese es tu punto de partida.",
        "Corre un mes en paralelo: el sistema nuevo y el viejo con los mismos datos. Compara libros y estados antes de apagar el viejo.",
        "Pide ayuda en la carga inicial: la mayoría de los sistemas en la nube (Cuadre incluido) te acompaña en la importación desde Excel.",
        "No migres a mitad de un período tributario si puedes evitarlo: elige fronteras naturales (inicio de año fiscal o de trimestre).",
      ],
    },
  ],
  moduleSlug: "contabilidad-general",
  moduleLabel: "Contabilidad General VEN-NIF",
  closing:
    "'Más usado' no significa 'mejor para ti': significa que muchos pasaron por ahí. Tu decisión debe salir de una prueba con tus propios datos y del costo total de crecer (por empresa, por usuario, por módulo). Si tu caso es el despacho o el contador con cartera, entra al demo de Cuadre y lleva tu cierre completo a la prueba: es la forma más rápida de saber si este sistema es para ti.",
  related: [
    "que-sistema-usar-contabilidad-negocio-venezuela",
    "software-contable-venezuela-cuanto-cuesta-como-elegir",
    "sistema-contable-nube-o-escritorio-venezuela",
  ],
},
```

---

## 6. Calendario editorial mes 2 — 8 briefs completos

Ritmo: 2 posts por semana. Cada brief ya trae keyword objetivo, estructura, módulo interno a enlazar y artículos relacionados. Todos siguen tu criterio editorial (método, no cifras que caducan). Cuando publiques cada uno, añade su URL al sitemap.

| # | Semana | Slug | Title (keyword) | Intención |
|---|---|---|---|---|
| 1 | S5 | `declaracion-iva-venezuela-paso-a-paso` | Declaración de IVA en Venezuela paso a paso | Informacional fuerte |
| 2 | S5 | `igtf-que-es-como-declararlo-venezuela` | IGTF en Venezuela: qué es y cómo se declara | Informacional (apoya módulo pos. 2) |
| 3 | S6 | `contabilizar-tasa-bcv-multimoneda` | Cómo contabilizar la tasa BCV | Informacional (apoya módulo) |
| 4 | S6 | `vacaciones-y-bono-vacacional-lottt-calculo` | Vacaciones y bono vacacional según la LOTTT | Informacional (apoya nómina) |
| 5 | S7 | `factura-fiscal-venezuela-requisitos` | Requisitos de una factura fiscal en Venezuela | Informacional (apoya facturación) |
| 6 | S7 | `cerrar-mes-10-empresas-sin-excel` | Cómo cerrar el mes de 10 empresas sin morir en Excel | Comercial despachos |
| 7 | S8 | `plan-de-cuentas-ven-nif-pyme` | Plan de cuentas VEN-NIF PYME: cómo estructurarlo | Informacional (apoya contabilidad) |
| 8 | S8 | `alternativas-saint-software-nube-venezuela` | Alternativas a Saint: del escritorio a la nube | Comparación comercial |

**Brief #1 — Declaración de IVA en Venezuela paso a paso.** Keyword: "declaración de iva venezuela". Estructura: quién debe declarar (contribuyentes ordinarios vs formales) → el ciclo del IVA (crédito fiscal de compras, débito de ventas, el resultado) → libro de compras y ventas como base → qué revisar antes de declarar (RIF válido de proveedores, facturas que dan crédito fiscal) → qué hacer con las retenciones → errores comunes (declarar con facturas sin RIF vigente, perder crédito fiscal) → checklist final. Enlaza módulos `declaracion-iva` y `tributario-seniat`. Relacionados: `validar-rif-seniat-libros-compras-ventas`, `igtf-que-es-como-declararlo-venezuela`.

**Brief #2 — IGTF: qué es y cómo se declara.** Keyword: "igtf venezuela". Tu módulo IGTF ya está en posición 2: este artículo refuerza esa autoridad. Estructura: qué es el Impuesto a las Grandes Transacciones Financieras y por qué existe → a qué pagos aplica (pagos en divisas) → quién lo cobra y quién lo declara → cómo se refleja en tus libros (cuenta y comprobante) → cómo lo automatiza un sistema con tasa BCV → preguntas frecuentes. Enlaza módulo `igtf`. Relacionados: `declaracion-iva-venezuela-paso-a-paso`, `tasa-bcv-en-la-contabilidad-venezuela`.

**Brief #3 — Contabilizar la tasa BCV y la multimoneda.** Keyword: "tasa bcv contabilidad". Estructura: por qué la multimoneda rompe los libros → qué tasa usar y cuándo → cómo registrar el comprobante de ajuste por variación cambiaria → reposición de la tasa BCV y su efecto en el cierre → cómo un sistema con sincronización diaria lo elimina. Enlaza módulos `tasas-bcv-multimoneda` y `contabilidad-general`. Relacionados: `igtf-que-es-como-declararlo-venezuela`, `ajuste-por-inflacion-nic-29-venezuela`.

**Brief #4 — Vacaciones y bono vacacional según la LOTTT.** Keyword: "vacaciones bono vacacional calculo venezuela". Estructura: días de vacaciones por antigüedad (15 + 1 por año, hasta 30) → bono vacacional equivalente → cómo se calcula el salario base de vacaciones (incluye alícuota de utilidades y bono) → registro contable de la provisión → ejemplos con cifras inventadas y redondeadas. Enlaza módulo `nomina`. Relacionados: `calcular-prestaciones-sociales-lottt-142-venezuela`, `nomina-venezuela-que-debe-calcular-tu-sistema`.

**Brief #5 — Requisitos de una factura fiscal válida.** Keyword: "factura fiscal venezuela requisitos". Estructura: qué convierte un recibo en factura fiscal → los datos obligatorios → facturación en divisas y su reflejo en Bs → imprenta digital y facturación electrónica → qué documentos NO dan crédito fiscal → cómo el sistema valida esto al cargar compras. Enlaza módulo `facturacion-pagos`. Relacionados: `validar-rif-seniat-libros-compras-ventas`, `declaracion-iva-venezuela-paso-a-paso`.

**Brief #6 — Cerrar el mes de 10 empresas sin morir en Excel (post comercial para despachos).** Keyword: "sistema contable para despachos". Estructura: el costo real de una cartera en Excel (cálculo de horas) → los 5 cuellos de botella del cierre multiempresa → el flujo de cierre con un sistema multientidad (importación, revisión, libros, declaración) → bitácora y roles: cómo auditar el trabajo de auxiliares → caso ilustrativo paso a paso. Enlaza `/para/despachos-contables/` (página de venta) + módulo `libros-reportes`. Relacionados: `checklist-cierre-contable-mensual-venezuela`, `sistemas-contables-mas-usados-venezuela-2027`.

**Brief #7 — Plan de cuentas VEN-NIF PYME.** Keyword: "plan de cuentas ven-nif". Estructura: qué cambia con VEN-NIF frente a PCGA → estructura recomendada por niveles → cuentas de ajuste por inflación → multimoneda en el plan de cuentas → errores comunes (plan heredado de otra normativa) → descarga/plantilla sugerida (genera el PDF desde tu blog: imán de enlaces). Enlaza módulo `contabilidad-general`. Relacionados: `ajuste-por-inflacion-nic-29-venezuela`, `que-sistema-usar-contabilidad-negocio-venezuela`.

**Brief #8 — Alternativas a Saint: del escritorio a la nube.** Keyword: "alternativas a saint". Estructura: por qué los despachos evalúan alternativas a Saint hoy (licencias por empresa, respaldo, ajuste por inflación) → qué buscar en una alternativa → comparativa honesta por categorías (ERP local, nube regional, nube venezolana) → cómo migrar tus datos de Saint → tabla de decisión. Enlaza la página comparativa (sección 7) + `/para/despachos-contables/`. Relacionados: `sistemas-contables-mas-usados-venezuela-2027`, `cerrar-mes-10-empresas-sin-excel`.

---

## 7. Página comparativa nueva — contenido completo

Crea la página `/comparativa/` (archivo `src/pages/comparativa.astro`, misma estructura de tu `/para/[slug]`), agrégala al navbar bajo "Módulos", y añádela al sitemap. Es la página que compite con "cómo elegir" y atrapa a quien ya está comparando. Texto listo:

**title:** `Cuadre vs Excel, Saint y Alegra | Comparativa de sistemas contables en Venezuela`

**description:** `Compara Cuadre con Excel, los sistemas de escritorio y las plataformas en la nube: multimoneda BCV, SENIAT, nómina LOTTT, ajuste por inflación y costos por empresa.`

**H1:** `Cuadre vs. los demás: qué sistema contable te conviene en Venezuela`

**Lead:** `Todas las opciones "funcionan". La diferencia aparece el día del cierre: en las tasas, en los formatos del SENIAT, en el costo de agregar la empresa 15 y en quién responde cuando algo falla. Aquí está la comparación honesta, criterio por criterio.`

**Tabla central (HTML):**

| Criterio | Excel | Escritorio (Saint, Profit, Gálac) | Nube regional (Alegra) | **Cuadre** |
|---|---|---|---|---|
| Acceso desde cualquier navegador | ❌ | ❌ | ✅ | ✅ |
| Empresas ilimitadas por una mensualidad | ⚠️ manual | ❌ licencia por empresa | ⚠️ según plan | ✅ |
| Tasa BCV automática | ⚠️ manual | ⚠️ según versión | ✅ | ✅ |
| Retenciones y planillas SENIAT | ⚠️ a mano | ✅ según versión | ⚠️ limitado | ✅ |
| Ajuste por inflación venezolano | ⚠️ a mano | ⚠️ según versión | ⚠️ limitado | ✅ |
| Nómina bajo LOTTT | ⚠️ a mano | ✅ | ⚠️ genérica | ✅ |
| Respaldo automático diario | ❌ | ❌ depende de ti | ✅ | ✅ |
| Soporte en español, en Venezuela | — | ✅ | ⚠️ regional | ✅ WhatsApp directo |

**Secciones de la página (texto):**

- **"Cuadre vs. Excel"** — Excel es gratis hasta que calculas tus horas: preparar libros, retenciones y ajustes a mano consume días de cada mes y no deja bitácora ni respaldo. Cuadre hace el mismo recorrido con validación de partida doble y libros listos: el despacho promedio recupera el costo de la mensualidad en el primer cierre.
- **"Cuadre vs. los sistemas de escritorio"** — Los ERP locales son potentes y llevaron décadas de contabilidad venezolana. Pero su licencia suele crecer por empresa o por computadora, el respaldo depende de la oficina y el acceso queda atado a un equipo. Cuadre funciona en la nube con empresas y usuarios ilimitados: agregas clientes sin comprar llaves, y tu cartera queda respaldada a diario.
- **"Cuadre vs. las plataformas regionales"** — Las plataformas de la región son excelentes en facturación y contabilidad general, pero su producto se diseña para muchos países a la vez. Las particularidades venezolanas —retenciones con planillas, IGTF, ajuste por inflación bajo norma local, nómina LOTTT— no siempre están en el centro del producto. En Cuadre son el centro.
- **CTA final:** `La prueba honesta es cerrar un mes con tus datos. Abre el demo y decide con el sistema encendido.`

**Schema:** usa el mismo patrón de tu home (`SoftwareApplication` + `FAQPage`) con 3 preguntas propias de esta página ("¿Cuadre reemplaza mi Saint?", "¿Puedo importar mis datos de Excel?", "¿Cuánto cuesta agregar más empresas?").

---

## 8. Calculadora de prestaciones sociales — spec + contenido

Es tu **imán de enlaces**: los blogs de contabilidad y los grupos de Facebook/Telegram de contadores enlazan herramientas útiles, casi nunca webs comerciales. La creas en `/calculadoras/prestaciones-sociales/` y la enlazas desde tu post `calcular-prestaciones-sociales-lottt-142-venezuela` (que ya está posicionado).

### 8.1 Spec técnico

- **Entradas:** salario mensual (Bs) · alícuota de bono de alimentación (opcional) · fecha de ingreso · fecha de corte (por defecto: hoy) · checkbox "trabajó el año completo" · si el período es menor, calcular proporcional.
- **Salidas (tarjeta resumen):**
  1. **Cuota trimestral acumulada** (cuotas de 15 días de salario normal por trimestre vencido).
  2. **Garantía de prestaciones** (30 días por año + 2 días adicionales por año a partir del segundo, acumulativos hasta 30 — método del art. 142 de la LOTTT).
  3. **Antigüedad en meses y días** (legible: "2 años, 3 meses y 12 días").
  4. Nota de método: qué fórmula se usó y el aviso de que el salario base es el **salario normal** (incluye alícuotas pagaderas en especie no dinerarias cuando corresponda según el caso).
- **Reglas de negocio:** todo cálculo con decimales, sin redondeos prematuros; muestra la fórmula con los números usados (transparencia = enlaces); meses incompletos se prorratean por días/30.
- **Disclaimer obligatorio en la página:** el mismo tono de tu `BLOG_DISCLAIMER`: "Herramienta informativa de carácter general; no constituye asesoría laboral. Verifica los criterios aplicables al caso concreto de tu trabajador."
- **JSON-LD:** `WebApplication` + `SoftwareApplication` (applicationCategory "FinanceApplication") para poder aparecer como resultado enriquecido.
- **CTA al resultado:** "¿Llevas esto a mano para cada empleado? Cuadre calcula prestaciones, vacaciones y utilidades de toda tu nómina automáticamente → [demo]".

### 8.2 Contenido de la página (texto listo)

**title:** `Calculadora de prestaciones sociales 2027 (LOTTT art. 142) | Cuadre`
**H1:** `Calculadora de prestaciones sociales según la LOTTT`
**Lead:** `Ingresa el salario y las fechas y obtén al instante la cuota trimestral y la garantía de prestaciones de un trabajador venezolano, con la fórmula visible. Si administras nómina en un sistema, esto ya debería salir solo: al final te contamos cómo lo hace Cuadre.`
**Sección "Cómo se calcula":** explica el método del artículo 142 en lenguaje claro: cuotas trimestrales equivalentes a 15 días de salario normal (o su proporcional por fracción), y la garantía adicional por antigüedad; remite a la norma vigente y a tu post del tema.
**Sección "Preguntas frecuentes" (3):** ¿Qué salario se usa (normal vs integral)? ¿Se pagan las cuotas trimestrales o al final? ¿Qué pasa con el fideicomiso?

---

## 9. Nuevas páginas /para/ — 3 nichos completos para `niches.ts`

Cada objeto va dentro del registro `nichePages` en `src/utils/niches.ts` (el sistema crea la página sola en `/para/<slug>/`). Recuerda añadir las 3 URLs al sitemap y enlazarlas desde la página `/para/` si tu listado no es automático.

### 9.1 Restaurantes y cafés

```ts
"restaurantes": {
  slug: "restaurantes",
  name: "Restaurantes y Cafés",
  badge: "Para restaurantes, cafés y panaderías",
  title: "Sistema Contable para Restaurantes en Venezuela | Cuadre",
  description:
    "Ordena la contabilidad de tu restaurante en Venezuela: ventas en divisas con IGTF, tasa BCV automática, libros SENIAT, nómina de tu personal y estados financieros mensuales.",
  h1: "Sistema contable para restaurantes y cafés en Venezuela",
  lead: "Tu caja trabaja en dólares y tu contabilidad tiene que cuadrar en bolívares. Cuadre sincroniza la tasa BCV, calcula el IGTF de tus ventas en divisas y deja tus libros del SENIAT listos cada mes, sin planillas.",
  problems: [
    {
      pain: "Ventas en divisas sin reflejo claro en bolívares",
      solution: "Registra tus operaciones multimoneda con tasa BCV sincronizada automáticamente: cada venta en divisas queda contabilizada en Bs sin cálculos manuales.",
    },
    {
      pain: "El IGTF de las ventas con tarjeta extranjera o divisas se pierde o se calcula mal",
      solution: "El sistema calcula y contabiliza el IGTF de las operaciones sujetas, con su cuenta y comprobante listos para tu declaración.",
    },
    {
      pain: "Insumos comprados a proveedores sin RIF o sin factura válida, sin crédito fiscal",
      solution: "Al cargar tus compras, el sistema valida RIF y requisitos de la factura fiscal para que no pierdas crédito fiscal que ya pagaste.",
    },
    {
      pain: "Nómina de cocineros, mesoneros y administrativos con horas variables",
      solution: "La nómina calcula según la LOTTT: prestaciones por cuotas trimestrales, vacaciones, utilidades y bonos, sin importar cuánta gente rote por turno.",
    },
  ],
  modules: [
    { slug: "facturacion-pagos", why: "Factura tus consumos y servicios con validez fiscal y controla tus cobros en Bs y divisas." },
    { slug: "igtf", why: "Calcula y contabiliza el IGTF de las operaciones en divisas automáticamente." },
    { slug: "tasas-bcv-multimoneda", why: "Tasa BCV sincronizada a diario para que tu contabilidad multimoneda cuadre sola." },
    { slug: "tributario-seniat", why: "Libros de compras y ventas y tus declaraciones listas cada período." },
    { slug: "nomina", why: "Todo el personal del restaurante bajo la LOTTT, calculado sin planillas." },
  ],
  faqs: [
    { q: "¿Cuadre reemplaza al sistema de punto de venta de mi restaurante?", a: "No: Cuadre es la parte contable y tributaria. Procesas tus ventas en tu POS y llevas el registro contable, fiscal y de nómina en Cuadre." },
    { q: "¿Sirve si solo tengo un local pequeño?", a: "Sí. Los restaurantes pequeños son los que más sufren con Excel; con una sola empresa registrada arrancas en minutos." },
    { q: "¿Puedo llevar la contabilidad yo mismo sin ser contador?", a: "El sistema está pensado para que el día a día sea simple (cargar ventas y compras); el cierre y las declaraciones quedan listos para tu contador o para el soporte de Cuadre." },
  ],
},
```

### 9.2 Profesionales independientes (médicos, abogados, ingenieros, consultores)

```ts
"profesionales-independientes": {
  slug: "profesionales-independientes",
  name: "Profesionales Independientes",
  badge: "Para médicos, abogados, ingenieros y consultores",
  title: "Sistema Contable para Profesionales Independientes en Venezuela | Cuadre",
  description:
    "Contabilidad en la nube para el libre ejercicio en Venezuela: honorarios en Bs y divisas, IGTF, retenciones ISLR que te hacen tus clientes y declaración ordenada, sin Excel.",
  h1: "Sistema contable para profesionales independientes en Venezuela",
  lead: "Ejercer por libre no te libra de la contabilidad. Cuadre ordena tus honorarios, las retenciones que te aplican tus clientes, tu declaración de ISLR y tus gastos, con una cuenta en la nube que puedes abrir hoy.",
  problems: [
    {
      pain: "Honorarios cobrados en divisas y registros en un cuaderno o Excel",
      solution: "Registra cada honorario multimoneda con tasa BCV automática: tu ingreso real en Bs queda contabilizado desde el día uno.",
    },
    {
      pain: "No sabes cuánto te retuvieron tus clientes ni cómo usarlo en tu declaración",
      solution: "Gestiona las retenciones ISLR que te practican: cada comprobante queda registrado y listo para tu declaración anual.",
    },
    {
      pain: "Gastos deducibles perdidos en recibos sin orden",
      solution: "Carga tus gastos con validación de factura fiscal y RIF del proveedor para defender tu deducción con documentos que el SENIAT acepta.",
    },
    {
      pain: "Contratas asistente o personal ocasional y la nómina te da miedo",
      solution: "Cuando contrates, la nómina LOTTT calcula prestaciones y obligaciones sin que contrates a alguien más para llevarla.",
    },
  ],
  modules: [
    { slug: "declaracion-islr", why: "Tu declaración de ISLR con las retenciones y deducciones ordenadas." },
    { slug: "retenciones", why: "Controla las retenciones que te practican tus clientes y las que tú practicas si tienes proveedores." },
    { slug: "tasas-bcv-multimoneda", why: "Honorarios en divisas contabilizados en Bs con tasa oficial diaria." },
    { slug: "estados-financieros", why: "Sabe cuánto gana realmente tu práctica cada mes, con estados financieros en PDF." },
    { slug: "contabilidad-general", why: "Libros y asientos bajo VEN-NIF sin ser especialista." },
  ],
  faqs: [
    { q: "¿Sirve para un médico que atiende en dos clínicas y también consulta privada?", a: "Sí: registras cada fuente de ingreso por separado y la contabilidad consolidada queda lista para tu ISLR." },
    { q: "¿Cuadre me hace las declaraciones por mí?", a: "El sistema prepara los cálculos, libros y planillas para que tú o tu asistente presenten en el portal del SENIAT; el soporte de Cuadre te guía si hay dudas." },
    { q: "¿Vale la pena si facturo poco?", a: "Es donde más duele el desorden: con pocos movimientos, ordenar el año toma minutos al mes en lugar de una semana en diciembre." },
  ],
},
```

### 9.3 Administradores de condominios y propiedades horizontales

```ts
"condominios": {
  slug: "condominios",
  name: "Condominios y Propiedades Horizontales",
  badge: "Para administradores de condominios",
  title: "Sistema Contable para Condominios en Venezuela | Cuadre",
  description:
    "Lleva la contabilidad de cada condominio en Venezuela: cuotas por apartamento, gastos comunes en Bs y divisas, tasa BCV, estados de cuenta por unidad y libros SENIAT.",
  h1: "Sistema contable para administradores de condominios en Venezuela",
  lead: "Cada edificio es una contabilidad completa: cuotas, gastos comunes, proveedores, saldos por apartamento. Con Cuadre administras todos tus condominios desde una cuenta, con estados de cuenta por unidad y libros listos.",
  problems: [
    {
      pain: "Un Excel distinto por edificio y saldos que nunca cuadran",
      solution: "Cada condominio es una empresa dentro de tu cuenta: plan de cuentas propio, movimientos separados y todos los edificios en un solo lugar.",
    },
    {
      pain: "Cuotas cobradas en Bs y divisas con tasa cambiante",
      solution: "La tasa BCV se sincroniza a diario y cada pago en divisas queda valorado correctamente en la contabilidad del edificio.",
    },
    {
      pain: "Estados de cuenta por apartamento hechos a mano",
      solution: "Genera el estado de cuenta por unidad y los reportes de junta de condominio en PDF, con el respaldo de la contabilidad real.",
    },
    {
      pain: "El administrador que entra nuevo no encuentra los registros",
      solution: "Bitácora, períodos cerrados y respaldos diarios: la administración del condominio sobrevive al cambio de personal.",
    },
  ],
  modules: [
    { slug: "contabilidad-general", why: "Una contabilidad completa por cada edificio, bajo VEN-NIF." },
    { slug: "libros-reportes", why: "Reportes por unidad y por edificio para asambleas y juntas de condominio." },
    { slug: "estados-financieros", why: "Estados financieros mensuales de cada condominio en PDF, listos para presentar." },
    { slug: "tasas-bcv-multimoneda", why: "Cuotas y gastos en multimoneda valorados con la tasa oficial." },
    { slug: "nube-seguridad", why: "Todos tus edificios respaldados a diario y accesibles desde donde estés." },
  ],
  faqs: [
    { q: "¿Puedo administrar varios edificios con una sola cuenta?", a: "Sí: cada condominio es una empresa independiente dentro de tu cuenta, con ilimitadas incluidas en la mensualidad." },
    { q: "¿Cuadre imprime los estados de cuenta por apartamento?", a: "Genera reportes por unidad en PDF con saldos, pagos y gastos comunes aplicados." },
    { q: "¿Los propietarios pueden consultar algo?", a: "El administrador comparte los reportes en PDF desde el sistema; el acceso al sistema queda para tu equipo con roles y permisos." },
  ],
},
```

---

## 10. FAQ nuevas para la portada — formato `data.ts`

Pega estas 6 preguntas al final del arreglo `faqs` de `src/utils/data.ts`. El JSON-LD `FAQPage` de la home se actualiza solo (tu `Layout` genera las preguntas desde ese arreglo) y atacan directamente las consultas que Google pregunta en "Más preguntas":

```ts
{
  q: "¿Cuál es el mejor sistema contable para contadores en Venezuela?",
  a: "El mejor sistema es el que cierra tu mes completo: contabilidad VEN-NIF, libros y retenciones del SENIAT, nómina LOTTT, tasa BCV automática y ajuste por inflación, con empresas ilimitadas si llevas cartera. Cuadre fue construido exactamente para ese flujo de trabajo del despacho venezolano; pruébalo con tus datos en el demo y compáralo con lo que usas hoy.",
},
{
  q: "¿Qué sistema puedo usar para llevar la contabilidad de mi negocio?",
  a: "Para un negocio con ventas en divisas y obligaciones del SENIAT, un sistema contable en la nube con multimoneda, IGTF y libros fiscales es la opción más práctica. Excel funciona solo para operaciones muy pequeñas; los sistemas de escritorio siguen siendo válidos para industrias con inventario complejo. Tenemos una guía completa para elegir según tu caso en el blog.",
},
{
  q: "¿Cuánto cuesta el sistema contable Cuadre?",
  a: "El Plan Nube Cuadre tiene una mensualidad única con empresas y usuarios ilimitados: no pagas por cada RIF ni por cada usuario adicional. Consulta el precio vigente en nuestra página de precios y pruébalo gratis en el demo antes de decidir.",
},
{
  q: "¿Puedo llevar varias empresas con una sola cuenta?",
  a: "Sí: Cuadre es multientidad por diseño. Agregas cada empresa de tu cartera con su plan de cuentas, sus libros y sus declaraciones, todo dentro de la misma mensualidad y con roles y permisos para tu equipo.",
},
{
  q: "¿Cuadre genera los libros y formatos que pide el SENIAT?",
  a: "Sí: libro de compras y ventas de IVA, retenciones de ISLR con sus planillas, cálculo de IGTF y soporte para tus declaraciones, además de los estados financieros bajo VEN-NIF con ajuste por inflación.",
},
{
  q: "¿Necesito instalar algo o puedo migrar desde Excel?",
  a: "No necesitas instalar nada: Cuadre funciona en el navegador con respaldos diarios automáticos. Y sí, puedes migrar: importa asientos y nóminas desde plantillas Excel/CSV con previsualización y validación de partida doble antes de confirmar.",
},
```

---

## 11. Mes 3: reseñas, casos de éxito, YouTube y prensa

### 11.1 Programa de reseñas (meta: 15 reseñas)

La reseña de Google es la prueba social más barata que existe y el factor local más fuerte del perfil. Cuando un cliente te confirme que el sistema le funciona, mándale esto por WhatsApp (ajusta el tono a tu estilo):

> ¡Hola [nombre]! Qué bueno que el cierre ya salió con Cuadre 🙌 ¿Te puedo pedir un favor? Una reseña corta en Google —2 líneas y 30 segundos— nos ayuda muchísimo a que otros contadores nos encuentren: [link directo de reseña de tu perfil]. Y cualquier cosa que quieras mejorar del sistema, me la dices directo a mí: aquí estoy.

- [ ] Consigue el link directo de reseña desde tu Perfil de Negocio (sección "Pide reseñas" → comparte el link corto `g.page/r/…/review`).
- [ ] Meta semanal: 1–2 reseñas. Responde TODAS en menos de 48 h mencionando algo específico que dijo el cliente.
- [ ] No publiques reseñas inventadas: Google las detecta y suspende perfiles, y te costaría más de lo que suma.

### 11.2 Casos de éxito (2–3 en el mes 3)

El contenido E-E-A-T que ningún competidor puede copiarte. Estructura para cada caso (publícalos como posts del blog, categoría "Casos"):

1. **El cliente** (con permiso, o anonimizado: "un despacho de Valencia con 18 empresas").
2. **El reto** — cifras concretas del dolor: horas por cierre, licencias pagadas, errores de tasa.
3. **La implementación** — cómo migraron (enlaza el post de migración), cuánto tomó, quién participó.
4. **El resultado** — números: "de 3 semanas a 2 días por cartera", "0 licencias por empresa", "cierre de diciembre completo con un auxiliar nuevo".
5. **La cita** — una frase textual del cliente (pedida por WhatsApp, autorizada por escrito).
6. **CTA** — al demo con mensaje prellenado: "quiero el mismo resultado".

### 11.3 Canal de YouTube

- [ ] Crea el canal `@cuadrecontable` y sube tus videos de TikTok como Shorts + los tutoriales de /videos completos.
- [ ] Cada video: título con keyword ("Cómo declarar el IGTF en Venezuela — paso a paso"), descripción con enlace al artículo correspondiente del blog, y tarjetas al demo.
- [ ] Añade el canal a `sameAs` (sección 2.4) y sube los videos con sus datos a /videos para el `VideoObject`.
- [ ] Los videos embebidos en los posts del blog aumentan el tiempo en página: embebe el tutorial de IGTF en el post de IGTF, y así con cada uno.

### 11.4 Prensa y colaboraciones contables

- [ ] Escribe a 3 medios/blogs contables venezolanos con este pitch (ajústalo):

> **Asunto:** Historia real: cómo los despachos venezolanos pasaron del Excel a la nube
>
> Hola [nombre], soy [tu nombre], fundador de Cuadre, un sistema contable venezolano en la nube. Tenemos datos y casos reales de despachos que bajaron su cierre de semanas a días (multiempresa, ajuste por inflación, SENIAT). Te ofrezco una nota completa lista para publicar, o una entrevista si prefieres. ¿Te la envío?

- [ ] Ofrece a 1–2 contadores con presencia en redes un webinar conjunto ("El cierre contable en 2027"): ellos ganan audiencia, tú enlaces, clientes y contenido para YouTube.

---

## 12. KPIs y rutina de medición

### KPIs al día 90

| Métrica | Hoy (dic 2026) | Meta día 90 |
|---|---|---|
| Búsqueda de marca "cuadre contable" | pos. 12 | **Top 3** |
| Impresiones/día (GSC) | 10 | **300–500** |
| Clics/día | 4 | **15–25** |
| Keywords en top 5 | ~3 | **8–10** |
| Backlinks | ~0 | **25+** |
| Reseñas en el perfil de Google | 0 | **15** |
| Eventos de conversión GA4 (demo + WhatsApp) | no medido | **30/mes** |

### Rutina semanal (lunes, 15 minutos)

1. **Search Console → Rendimiento (últimos 7 días):** qué consultas crecieron, qué páginas perdieron posición.
2. **Búsqueda de marca:** busca "cuadre contable" en modo incógnito y anota tu posición real.
3. **Perfil de Google:** nuevas reseñas (responder hoy), publicar el post semanal del perfil.
4. **GA4:** eventos `click_demo` y `click_whatsapp` de la semana anterior.
5. **Decisión de contenido:** la consulta que más creció esta semana es el tema del post de la semana siguiente. Ese es el ciclo que nunca se detiene.

### Después del día 90

- Refresca cada trimestre los posts con mejor posición pero CTR bajo (nuevo año en el title, nueva intro).
- Duplica el esfuerzo en lo que funcionó: si las comparativas trajeron demo, haz más comparativas (vs Profit, vs MicroTech, vs Gálac).
- Evalúa contenido para buscadores nuevos: en 2027, mantén el blog respondiendo también en formato corto para resultados de IA (respuestas directas, tablas, definiciones claras al inicio de cada sección).

---

## 13. Checklist resumido

**Semana 1 — Fundamentos**
- [ ] Comprar dominio (cuadrecontable.com + .com.ve) y configurar en Vercel como Primary
- [ ] `vercel.json` con redirección 301 · `SITE.url` · sed en sitemap y robots · recompilar
- [ ] Search Console del dominio nuevo: propiedad + sitemap + Cambiar de dirección
- [ ] GA4 + Clarity instalados con eventos `click_demo` y `click_whatsapp`

**Semana 2 — On-page**
- [ ] H1 de la portada con keyword (Hero.astro) · H1 de /precios · title/H1 de /videos
- [ ] `sameAs` con YouTube/Instagram/LinkedIn · crear los perfiles con el mismo handle
- [ ] `VideoObject` en /videos · demo de Render en plan con always-on

**Semana 3 — Autoridad local**
- [ ] Perfil de Google al 100 % (categoría, descripción, fotos, servicios, Q&A, link de reseña)
- [ ] 10–12 perfiles/directorios con enlace (Product Hunt, AlternativeTo, Capterra, G2, SaaSHub, LinkedIn...)
- [ ] Primeras 3 reseñas con la plantilla de WhatsApp

**Semana 4 — Contenido mes 1**
- [ ] Publicar post #1 (`que-sistema-usar-contabilidad-negocio-venezuela`) + sitemap
- [ ] Publicar post #2 (`sistemas-contables-mas-usados-venezuela-2027`) + sitemap
- [ ] Publicar página `/comparativa/` + sitemap

**Mes 2 — Contenido y enlaces**
- [ ] 8 posts del calendario editorial (2/semana) + enlazado interno al módulo correspondiente
- [ ] Calculadora de prestaciones sociales en línea y anunciada al post de LOTTT
- [ ] 5–8 enlaces: artículos invitados, colaboraciones TikTok, cámaras y colegios

**Mes 3 — Local, social y conversión**
- [ ] 15 reseñas acumuladas + 1 publicación semanal en el perfil
- [ ] 2–3 casos de éxito publicados
- [ ] Canal YouTube activo + videos embebidos en el blog
- [ ] 1 nota de prensa o colaboración con medio contable

**Semana 13 — Medir y decidir**
- [ ] Comparar KPIs contra la meta, refrescar titles de páginas con CTR bajo, planear el siguiente trimestre con base en las consultas que crecieron

---

*Documentos de referencia usados para este plan: auditoría técnica del código (dic 2026), datos de Search Console aportados por ti, SERP capturada de "sistema contable venezuela" y búsqueda de competidores en vivo. Los textos de posts y páginas respetan tu criterio editorial de `blog.ts` (no se citan alícuotas ni fechas de vencimiento; se explica el método y se remite a la norma vigente).*
