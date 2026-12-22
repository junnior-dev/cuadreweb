// ==========================================================================
// CONFIGURACIÓN CENTRAL DEL SITIO — CUADRE
// Edita SOLO este archivo para cambiar el dominio, WhatsApp, TikTok o demo.
// ==========================================================================

export const SITE = {
  // Nombre de la marca
  name: "Cuadre Sistema Contable",
  legalName: "Cuadre Sistema Contable para Venezuela",

  // Descripción corta por defecto (meta description y JSON-LD Organization)
  tagline:
    "Sistema contable y tributario en la nube para contadores de Venezuela: contabilidad VEN-NIF, declaraciones SENIAT, nómina según la ley y empresas ilimitadas.",

  // ---------------------------------------------------------------
  // Dominio ACTUAL donde el sitio está publicado y sirve contenido.
  // Los canonicals, Open Graph, JSON-LD, sitemap y robots apuntan aquí,
  // que es lo que Google necesita para indexar la web YA.
  // Cuando compres el dominio definitivo (p. ej. www.cuadrecontable.com),
  // cambia esta línea y también las URLs de public/sitemap.xml y
  // public/robots.txt, luego recompila.
  // ---------------------------------------------------------------
  url: "https://cuadrecontable.vercel.app",

  // ---------------------------------------------------------------
  // WHATSAPP — Formato internacional para que el enlace funcione:
  // país 58 + móvil 4247253544 (se elimina el cero inicial del 0424).
  // wa.me NO acepta "580424..." — el formato correcto es 584247253544.
  // ---------------------------------------------------------------
  whatsappNumber: "584247253544",
  whatsappDisplay: "+58 424 725 3544",
  whatsappDefaultMsg:
    "Hola, quiero información sobre el sistema contable Cuadre",

  // TikTok
  tiktokUrl: "https://www.tiktok.com/@cuadrecontable",
  tiktokHandle: "@cuadrecontable",

  // Perfil de Google Business (reseñas reales)
  googleBusinessUrl: "https://www.google.com/search?q=Cuadre+Contable+Venezuela",
  googleRating: "5.0",
  googleReviewCount: 4,

  // Demo en vivo del sistema (actualízalo si cambias el enlace)
  // La raíz redirige a /login; demoLoginUrl apunta directo al inicio de sesión.
  demoUrl: "https://cuadre-x1du.onrender.com",
  demoLoginUrl: "https://cuadre-x1du.onrender.com/login",

  // Imagen para Open Graph (1200x630 en public/og-default.png):
  // aparece al compartir el sitio por WhatsApp, Telegram, redes, etc.
  ogImage: "/og-default.png",

  // Ubicación y idioma para SEO local
  country: "Venezuela",
  locale: "es_VE",
};

/**
 * Construye el enlace de WhatsApp con mensaje prellenado.
 * Ejemplo: waLink() => https://wa.me/584247253544?text=Hola%2C...
 */
export function waLink(msg: string = SITE.whatsappDefaultMsg): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

/**
 * URL absoluta y canónica de una página del sitio.
 * pageUrl()        => https://www.cuadrecontable.com/
 * pageUrl("/faq")  => https://www.cuadrecontable.com/faq/
 */
export function pageUrl(path: string = "/"): string {
  if (path === "/" || path === "") return `${SITE.url}/`;
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}/`;
}

/** Enlace directo al WhatsApp del usuario con mensaje por defecto */
export const WHATSAPP_URL = waLink();
