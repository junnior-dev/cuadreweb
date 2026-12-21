# Cuadre — Sitio Web Oficial

Sitio web de alta conversión para el **Sistema Contable Cuadre (Venezuela)**,
construido con **Astro + Tailwind CSS** sobre la plantilla AgenceX (diseño y
colores originales de la plantilla intactos).

- 23 páginas estáticas listas para indexar en Google
- SEO técnico completo: canonical, Open Graph, Twitter Card, sitemap.xml,
  robots.txt y datos estructurados JSON-LD (Organization, WebSite,
  SoftwareApplication, FAQPage, BreadcrumbList, ItemList)
- CTAs de conversión a WhatsApp y TikTok en todas las páginas
- Botón flotante de WhatsApp en todo el sitio
- Capa de animaciones UI/UX 2026: GSAP + ScrollTrigger + SplitText + Lenis
  (scroll suave con inercia, tipografía cinética, reveals con stagger,
  scrollytelling en escritorio, spotlight en tarjetas y header de cristal)

---

## 1. Antes de publicar — 3 cosas que debes cambiar

### a) Tu dominio (OBLIGATORIO)

Abre `src/utils/site.ts` y reemplaza:

```ts
url: "https://cuadrecontable.vercel.app",
```

por tu dominio real (sin "/" al final). Mientras uses la URL de Vercel, deja
esta configuración. Cuando compres un dominio propio, reemplázala también en
`public/sitemap.xml` y `public/robots.txt`.

### b) WhatsApp (ya configurado)

El número está configurado como **584247253544** en `src/utils/site.ts`.

IMPORTANTE: escribiste "+5804247253544", pero WhatsApp **no acepta el cero
inicial** del 0424 en formato internacional. El enlace funcional es
`wa.me/584247253544` (= +58 424 725 3544). Si tu número real fuera otro,
cambia `whatsappNumber` en `src/utils/site.ts`.

### c) Demo en vivo

En `src/utils/site.ts` está el enlace del demo que aparece en tu propuesta
comercial (`https://cuadre-x1du.onrender.com`). Actualízalo si cambias de URL.

---

## 2. Colocar tus capturas reales del sistema

Las capturas reales del sistema se guardan en `public/assets/`.

Para colocar cada captura:

1. Copia la captura a `public/assets/`.
2. Agrega o modifica la ruta en `src/utils/capturas.ts`.
3. Usa rutas públicas que comiencen con `/assets/`, por ejemplo
   `/assets/contabilidad-general.png`.

Las capturas principales disponibles son:

| Archivo | Uso |
|---|---|
| `imagendasboard.webp` | Dashboard principal del inicio |
| `cargarapida.png` | Facturación y carga rápida |
| `declaracioniva.png` | Declaración de IVA |
| `contabilidad-general.png` | Contabilidad general |
| `tasas-bcv-multimoneda.png` | Tasas BCV y multimoneda |
| `ajuste-inflacion.png` | Ajuste por inflación NIC 29 |
| `tributario-seniat.png` | Tributación SENIAT |
| `retenciones-iva-islr.png` | Retenciones de IVA e ISLR |
| `declaracion-islr.png` | Declaración de ISLR |
| `igtf.png` | IGTF |
| `impuestos-municipales.png` | Impuestos municipales |
| `nomina.png` | Nómina venezolana |
| `libros-reportes.png` | Libros y reportes |
| `estados-financieros.png` | Estados financieros |
| `nube-seguridad.png` | Nube y seguridad |

Las miniaturas de los videos de TikTok se cargan automáticamente (ver abajo).

---

## 3. Agregar tus videos de TikTok

Abre `src/utils/data.ts` y busca la sección `tiktokVideos`. Pega el enlace de
cada video (Compartir → Copiar enlace en TikTok):

```ts
export const tiktokVideos = [
  { url: "https://www.tiktok.com/@cuadrecontable/video/1234567890123456789", caption: "Declaración jurada de ISLR anual en Cuadre" },
  { url: "https://www.tiktok.com/@cuadrecontable/video/9876543210987654321", caption: "Módulo de nómina: corridas, recibos y TXT bancario" },
];
```

El sitio convierte cada enlace en una **tarjeta con miniatura y botón de
play**; al hacer clic, el reproductor oficial de TikTok se abre en una
ventana modal (el script de TikTok se carga bajo demanda, sin ralentizar la
página). Solo se publican los videos que tengan URL completa; los que no la
tengan se omiten de la lista.

---

## 4. Textos y contenido

Todo el contenido del sitio vive en **`src/utils/data.ts`**: módulos,
preguntas frecuentes, precios, pasos, lista de características y navegación.
Los textos legales están en `src/pages/terminos.astro` y
`src/pages/privacidad.astro` (revísalos y ajústalos a tu operativa real).

Los precios publicados ($150 de activación, $75/mes, $750/año) provienen de
tu propuesta comercial incluida en el repositorio del sistema. Si cambian,
edítalos en `src/utils/data.ts` (sección `pricing`).

---

## 5. Animaciones UI/UX (GSAP + ScrollTrigger + SplitText + Lenis)

El sitio tiene una capa profesional de micro-interacciones y animaciones
concentrada en **`src/scripts/animations.js`** (importado una sola vez desde
`Layout.astro`). No hay que tocar nada para que funcione; esto es referencia:

| Efecto | Dónde | Cómo se controla |
|---|---|---|
| Scroll suave con inercia (Lenis) | Todo el sitio | Duración y easing en `initLenis()` |
| Aparición al hacer scroll | Elementos con `data-reveal` | Variantes: `fade-up`, `fade-right`, `fade-left`, `zoom` |
| Cascada en tarjetas (stagger) | Grids con `data-reveal-group` | El padre marca el grupo; cada hijo entra con 0.08 s de diferencia |
| Tipografía cinética | Titulares con `data-split` | SplitText divide por líneas enmascaradas; se re-divide solo al cambiar tamaño |
| Contadores | Valores con `data-counter` | Detecta el número y su sufijo ("20+", "100%") y cuenta al entrar en pantalla |
| Spotlight bento | Tarjetas con `data-spotlight` | Brillo radial que sigue al cursor (solo dispositivos con puntero) |
| Scrollytelling (pin + scrub) | Sección "Empieza en 3 pasos" | Solo escritorio y pantallas altas; en móvil queda la cascada normal |
| Header de cristal | Barra de navegación al hacer scroll | Vidrio translúcido en escritorio, fondo sólido en móvil |
| Parallax de manchas | Decorados con `data-parallax` | Valor = desplazamiento vertical en px (solo escritorio) |

Seguridad integrada:

- **`prefers-reduced-motion`**: si el usuario activa "reducir movimiento" en su
  sistema, se desactivan todas las animaciones y el contenido se muestra
  estático y completo.
- **Sin JavaScript todo se ve normal**: ningún elemento se oculta por CSS de
  antemano; la misma capa que oculta es la que anima.
- **Rendimiento**: solo se animan `transform` y `opacity` (GPU), con
  `gsap.matchMedia()` para separar efectos de escritorio y móvil.

Para ajustar velocidades: duraciones (0.5–0.9 s) y easings están al inicio de
cada función del módulo.

## 6. Publicar el sitio

El sitio es 100% estático (carpeta `dist/`). Opciones:

- **Netlify / Vercel / Cloudflare Pages (recomendado, gratis):** conecta el
  repositorio; comando de build `npm run build`, carpeta de salida `dist`.
  O arrastra la carpeta `dist/` a app.netlify.com/drop y en minutos tienes la web en línea.
- **Hosting con cPanel:** sube el contenido de `dist/` a `public_html`.

Comandos locales:

```bash
npm install     # instalar dependencias (una vez)
npm run dev     # desarrollo en http://localhost:4321
npm run build   # generar el sitio en dist/
npm run preview # previsualizar la build
```

## 7. Checklist para indexar en buscadores

### Antes de enviar URLs

- [ ] Confirmar que `src/utils/site.ts` usa el dominio definitivo.
- [ ] Ejecutar `npm run build` sin errores.
- [ ] Verificar que `public/sitemap.xml` usa el mismo dominio.
- [ ] Verificar que `public/robots.txt` permite rastreo y contiene el sitemap.
- [ ] Comprobar que todas las páginas tienen título, descripción y canonical.
- [ ] Publicar el sitio nuevo o los cambios en producción.

Sitemap actual:

```text
https://cuadrecontable.vercel.app/sitemap.xml
```

### Google Search Console

1. Entra a [Google Search Console](https://search.google.com/search-console).
2. Agrega la propiedad del dominio actual:
   ```text
   https://cuadrecontable.vercel.app
   ```
3. Verifica la propiedad con el método que Google indique.
4. Abre **Sitemaps** y envía:
   ```text
   sitemap.xml
   ```
5. Revisa **Inspección de URL** para probar las rutas importantes.
6. Usa **Prueba de URL activa** y luego **Solicitar indexación**.
7. Comprueba el estado con:
   ```text
   site:cuadrecontable.vercel.app
   ```

Solicitar indexación no garantiza publicación inmediata ni posicionamiento.
Google puede tardar varios días o semanas.

Páginas que conviene solicitar primero:

1. `https://cuadrecontable.vercel.app/`
2. `https://cuadrecontable.vercel.app/modulos/`
3. `https://cuadrecontable.vercel.app/modulos/contabilidad-general/`
4. `https://cuadrecontable.vercel.app/modulos/facturacion-pagos/`
5. `https://cuadrecontable.vercel.app/modulos/declaracion-iva/`
6. `https://cuadrecontable.vercel.app/modulos/retenciones/`
7. `https://cuadrecontable.vercel.app/modulos/declaracion-islr/`
8. `https://cuadrecontable.vercel.app/modulos/nomina/`
9. `https://cuadrecontable.vercel.app/modulos/tributario-seniat/`
10. `https://cuadrecontable.vercel.app/modulos/igtf/`
11. `https://cuadrecontable.vercel.app/precios/`
12. `https://cuadrecontable.vercel.app/contacto/`
13. `https://cuadrecontable.vercel.app/faq/`
14. `https://cuadrecontable.vercel.app/videos/`

### Bing Webmaster Tools

1. Entra a [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Registra `https://cuadrecontable.vercel.app`.
3. Verifica la propiedad.
4. En **Sitemaps**, envía:
   ```text
   https://cuadrecontable.vercel.app/sitemap.xml
   ```
5. Usa la inspección de URLs para probar las páginas principales.

Bing puede ayudar a distribuir resultados hacia otros servicios de Microsoft.

### IndexNow

[IndexNow](https://www.indexnow.org/) permite informar cambios rápidamente a
Bing, Yandex y otros participantes.

1. Genera una clave de IndexNow.
2. Publica `CLAVE.txt` en la raíz del sitio.
3. Envía solo URLs nuevas, modificadas o eliminadas.
4. Para automatizarlo, agrega el envío de URLs al proceso de despliegue.

IndexNow ayuda al descubrimiento de cambios, pero no garantiza que una página
aparezca en los resultados.

### Yandex Webmaster

Este motor es opcional para el mercado venezolano:

- [Yandex Webmaster](https://webmaster.yandex.com/)
- [Documentación IndexNow de Yandex](https://yandex.com/support/webmaster/indexing-options/index-now.html)

### Google Perfil de Empresa

Si tienes atención presencial o una dirección física, registra el negocio en:

- [Google Perfil de Empresa](https://www.google.com/business/)
- [Google Maps](https://www.google.com/maps)

Esto permite aparecer en búsquedas locales. No reemplaza a Search Console.

### Pruebas recomendadas

- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Prueba de resultados enriquecidos](https://search.google.com/test/rich-results)
- [Validador de datos estructurados](https://validator.schema.org/)
- [Inspección de URLs de Google](https://search.google.com/search-console)

### Nombre de dominio propio

Mientras uses `cuadrecontable.vercel.app`, puedes indexar sin problema. Para una
marca más profesional, compra un dominio como `cuadrecontable.com` y después:

1. Configura el dominio en Vercel.
2. Cambia `SITE.url` en `src/utils/site.ts`.
3. Actualiza `public/sitemap.xml` y `public/robots.txt`.
4. Redirecciona permanentemente el dominio anterior al nuevo.
5. Agrega ambos dominios a Search Console durante la migración.
6. Solicita indexación de las páginas más importantes del dominio nuevo.

## 8. Estructura del proyecto

```
src/
  utils/site.ts          ← CONFIGURACIÓN (dominio, WhatsApp, TikTok, demo)
  utils/data.ts          ← CONTENIDO (módulos, FAQ, precios, videos, nav)
  layouts/Layout.astro   ← SEO central (meta, OG, JSON-LD)
  scripts/animations.js  ← ANIMACIONES (GSAP + ScrollTrigger + SplitText + Lenis)
  components/
    elements/            ← Navbar y Footer
    sections/            ← Hero, Beneficios, Módulos, Cumplimiento, Videos, Precios, FAQ…
    shared/              ← Botones, contenedores, placeholder de imágenes
  pages/
    index.astro          ← Inicio
    modulos/             ← Hub de módulos + 14 páginas SEO por módulo
    precios.astro  faq.astro  videos.astro  contacto.astro
    terminos.astro  privacidad.astro  404.astro
public/
  robots.txt  sitemap.xml  favicon.svg
```

## 9. Licencia

Plantilla base AgenceX (LICENCE.md incluido). Contenido y adaptación:
Cuadre — Sistema Contable VE.


## Blog

Los artículos viven en `src/utils/blog.ts` (arreglo `posts`). Para publicar uno nuevo: agrega el objeto y su URL `/blog/<slug>/` en `public/sitemap.xml`. Las páginas `/blog/` y `/blog/<slug>/` se generan solas. Evita citar alícuotas, fechas o montos tributarios en los artículos: la normativa cambia y quedarían desactualizados.
