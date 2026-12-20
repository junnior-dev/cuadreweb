# Cuadre — Sitio Web Oficial

Sitio web de alta conversión para el **Sistema Contable Cuadre (Venezuela)**,
construido con **Astro + Tailwind CSS** sobre la plantilla AgenceX (diseño y
colores originales de la plantilla intactos).

- 15 páginas estáticas listas para indexar en Google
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
url: "https://www.cuadrecontable.com",
```

por tu dominio real (sin "/" al final). Luego abre `public/sitemap.xml` y
`public/robots.txt` y reemplaza allí también
`https://www.cuadrecontable.com` por tu dominio (están escritos a mano).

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

El sitio **NO trae mockups inventados**: donde van las imágenes hay marcos en
blanco con una etiqueta que indica qué captura colocar.

Para colocar cada captura:

1. Copia tu imagen a `public/images/` (ejemplo: `public/images/dashboard.webp`)
2. Busca en la página correspondiente el componente `ImagePlaceholder` y
   reemplázalo por tu imagen, por ejemplo:

```html
<img
  src="/images/dashboard.webp"
  alt="Dashboard del sistema Cuadre"
  class="w-full h-full rounded-3xl object-cover"
/>
```

Los lugares donde hay espacios en blanco para tus capturas:

| Página | Espacio |
|---|---|
| Inicio (héroe) | Captura del dashboard |
| Inicio (sobre Cuadre) | Carga rápida de facturas |
| Inicio (por qué Cuadre) | Módulo de declaraciones SENIAT |
| Cada página de módulo | Captura del propio módulo |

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

## 7. Para indexar rápido en Google

1. Publica el sitio con tu dominio real (paso 1a).
2. Entra a [Google Search Console](https://search.google.com/search-console),
   agrega tu dominio y verifica la propiedad.
3. Envía el sitemap: `https://tudominio.com/sitemap.xml`.
4. Usa "Inspección de URL → Solicitar indexación" para la portada y las
   páginas de módulos.
5. Enlaza la web desde tu perfil de TikTok (@cuadrecontable) y del demo:
   los enlaces sociales aceleran el descubrimiento del sitio.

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
