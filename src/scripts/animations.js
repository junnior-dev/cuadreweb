// ==========================================================================
// CUADRE — Módulo centralizado de animaciones UI/UX (tendencias 2026)
// Stack: GSAP + ScrollTrigger + SplitText (incluido en gsap) + Lenis
//
// Reglas técnicas aplicadas:
//  1. Compatibilidad con View Transitions: la inicialización corre dentro de
//     `astro:page-load` y la limpieza en `astro:before-swap`. Como fallback
//     (sitio sin <ClientRouter />) también corre en DOMContentLoaded. Un
//     flag en <html> evita dobles inicializaciones.
//  2. Todo encapsulado con gsap.matchMedia(): efectos complejos (pinning,
//     parallax, tipografía cinética con re-split) solo en escritorio;
//     transiciones ligeras en móvil.
//  3. Accesibilidad: se respeta `prefers-reduced-motion` (sin Lenis, sin
//     pin, sin reveals; el contenido se muestra estático y limpio).
//  4. Rendimiento GPU: solo se animan `transform` (x/y/scale) y `opacity`.
//     Nunca width/height/top/left/margin.
//  5. Robustez: ningún elemento se oculta por CSS de antemano; todas las
//     animaciones son `from()`/`fromTo()` creadas por JS. Si el JS falla,
//     la página se ve normal.
// ==========================================================================

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

// --------------------------------------------------------------------------
// Pre-ocultación segura de titulares cinéticos (data-split)
// Se inyecta SOLO cuando el JS cargó y el usuario no pidió reduced-motion:
// si este archivo no llega a ejecutarse, el CSS nunca se inyecta y la página
// se ve normal (nada queda invisible). El mismo archivo que oculta es el que
// anima, por lo que el contenido siempre termina visible.
// --------------------------------------------------------------------------
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

function injectSplitGuard() {
  if (window.matchMedia(REDUCE_QUERY).matches) return;
  document.documentElement.classList.add("anim-boot");
  const style = document.createElement("style");
  style.id = "anim-boot-style";
  style.textContent =
    ".anim-boot [data-split]:not(.is-split){visibility:hidden}";
  document.head.appendChild(style);
}

if (document.readyState !== "loading") {
  injectSplitGuard();
} else {
  document.addEventListener(
    "DOMContentLoaded",
    injectSplitGuard,
    { once: true },
  );
}

// --------------------------------------------------------------------------
// Estado global del módulo
// --------------------------------------------------------------------------
let mm = null; // instancia de gsap.matchMedia() de la página activa
let lenis = null;
let booted = false;
let extraCleanups = [];

function prefersReducedMotion() {
  return window.matchMedia(REDUCE_QUERY).matches;
}

/** Espera las fuentes (máx. 1200 ms) para dividir líneas con métricas correctas */
const fontsReady = () =>
  Promise.race([
    document.fonts && document.fonts.status !== "loaded"
      ? document.fonts.ready
      : Promise.resolve(),
    new Promise((resolve) => setTimeout(resolve, 1200)),
  ]);

// --------------------------------------------------------------------------
// A · SMOOTH SCROLL CON INERCIA (LENIS + GSAP TICKER)
// --------------------------------------------------------------------------
function initLenis() {
  if (prefersReducedMotion() || lenis) return;
  lenis = new Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Enlaces a #seccion: desplaza dejando aire para la barra de navegación
    anchors: { offset: -96 },
  });
  lenis.on("scroll", ScrollTrigger.update);
  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);
  extraCleanups.push(() => {
    gsap.ticker.remove(raf);
    lenis?.destroy();
    lenis = null;
  });
}

// --------------------------------------------------------------------------
// B · SCROLL REVEAL (data-reveal="fade-up|fade-right|fade-left|zoom")
// --------------------------------------------------------------------------
function initReveals() {
  const variants = {
    "fade-up": { y: 32 },
    "fade-right": { x: -32 },
    "fade-left": { x: 32 },
    zoom: { y: 16, scale: 0.94 },
  };
  document.querySelectorAll("[data-reveal]").forEach((el) => {
    const kind = el.getAttribute("data-reveal") || "fade-up";
    const base = variants[kind] || variants["fade-up"];
    const delay = parseFloat(el.getAttribute("data-reveal-delay") || "0");
    gsap.from(el, {
      ...base,
      opacity: 0,
      duration: 0.85,
      delay,
      ease: "power3.out",
      // Al terminar se retiran los estilos inline: los hovers de Tailwind
      // (p. ej. hover:-translate-y-1) vuelven a funcionar tal cual la plantilla.
      clearProps: "all",
      scrollTrigger: {
        trigger: el,
        start: "top 85%",
        once: true,
        invalidateOnRefresh: true,
      },
    });
  });

  // C · STAGGER (cascada en grids y tarjetas): data-reveal-group en el padre.
  // El valor "mobile-only" se usa en secciones donde en escritorio el
  // scrollytelling (pinning + scrub) controla los mismos elementos.
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    const children = Array.from(group.children);
    if (!children.length) return;
    const mode = group.getAttribute("data-reveal-group");
    if (mode === "mobile-only") {
      mm.add("(max-width: 1023px)", () => {
        const tween = gsap.from(children, {
          y: 32,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "all",
          scrollTrigger: {
            trigger: group,
            start: "top 85%",
            once: true,
            invalidateOnRefresh: true,
          },
        });
        return () => tween.scrollTrigger?.kill();
      });
      return;
    }
    gsap.from(children, {
      y: 32,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
      stagger: 0.08,
      clearProps: "all",
      scrollTrigger: {
        trigger: group,
        start: "top 85%",
        once: true,
        invalidateOnRefresh: true,
      },
    });
  });
}

// --------------------------------------------------------------------------
// H · RED DE SEGURIDAD DE VISIBILIDAD (watchdog)
// Garantía absoluta: ningún elemento con data-reveal / dentro de
// data-reveal-group puede quedarse invisible. Si por cualquier carrera de
// timing (salto de scroll con la tecla End o con anclas, refresco de
// métricas por fuentes lentas, cambio de pestaña, etc.) el trigger no llegó
// a dispararse, en cuanto el elemento esté en pantalla se muestra al instante
// y se retira su tween/trigger para que no lo vuelva a ocultar.
// En el flujo normal de scroll esta red NUNCA interviene: cuando un elemento
// alcanza la zona visible, su animación ya terminó (opacity 1) o está en
// curso (isTweening), así que solo actúa sobre elementos realmente atascados.
// --------------------------------------------------------------------------
function initWatchdog() {
  const singles = Array.from(document.querySelectorAll("[data-reveal]"));
  const groups = Array.from(document.querySelectorAll("[data-reveal-group]"));
  if (!singles.length && !groups.length) return;

  const fix = (el) => {
    if (parseFloat(getComputedStyle(el).opacity) >= 0.99) return; // ya visible
    if (gsap.isTweening(el)) return; // animándose ahora mismo, normal
    const r = el.getBoundingClientRect();
    // ¿El usuario ya lo alcanza en pantalla? Entonces debe verse sí o sí.
    if (r.top >= window.innerHeight - 2) return; // aún bajo el pliegue
    ScrollTrigger.getAll().forEach((st) => {
      const trig = st.trigger;
      const isMine =
        trig === el ||
        (trig && trig.hasAttribute === "function" &&
          trig.hasAttribute("data-reveal-group") &&
          trig.contains(el));
      if (isMine) {
        st.animation?.kill();
        st.kill();
      }
    });
    gsap.set(el, { clearProps: "all" });
  };

  let queued = false;
  const audit = () => {
    queued = false;
    singles.forEach(fix);
    groups.forEach((g) => Array.from(g.children).forEach(fix));
  };
  const requestAudit = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(audit);
  };

  window.addEventListener("scroll", requestAudit, { passive: true });
  // Ambos eventos se canalizan por requestAudit (rAF): la auditoría corre
  // FUERA del despacho interno de ScrollTrigger, nunca en medio de un refresh.
  ScrollTrigger.addEventListener("refresh", requestAudit);
  ScrollTrigger.addEventListener("scrollEnd", requestAudit);
  // Ráfagas iniciales: cubren carreras durante la carga (fuentes, layout).
  const timers = [600, 1500, 3000].map((t) => setTimeout(audit, t));

  extraCleanups.push(() => {
    window.removeEventListener("scroll", requestAudit);
    ScrollTrigger.removeEventListener("refresh", audit);
    ScrollTrigger.removeEventListener("scrollEnd", requestAudit);
    timers.forEach(clearTimeout);
  });
}

// --------------------------------------------------------------------------
// D · TIPOGRAFÍA CINÉTICA (SPLITTEXT — líneas enmascaradas)
//     data-split en titulares principales (Hero y encabezados de sección)
// --------------------------------------------------------------------------
function initSplitText() {
  const targets = document.querySelectorAll("[data-split]");
  if (!targets.length || prefersReducedMotion()) return;

  fontsReady().then(() => {
    targets.forEach((el) => {
      try {
        if (el.__split) return; // evita doble split en re-inits
        el.__split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          aria: "auto",
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.9,
              stagger: 0.06,
              ease: "power4.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            });
          },
        });
      } catch {
        /* si el split falla, el titular se muestra estático */
      }
      el.classList.add("is-split"); // retira la pre-ocultación segura
    });
    ScrollTrigger.refresh();

    // Red de seguridad: ningún titular queda oculto por más de 2.5 s
    setTimeout(() => {
      targets.forEach((el) => el.classList.add("is-split"));
    }, 2500);
  });

  extraCleanups.push(() => {
    targets.forEach((el) => {
      el.__split?.revert();
      delete el.__split;
    });
  });
}

// --------------------------------------------------------------------------
// E · SCROLLYTELLING (pinning + scrubbing — SOLO DESKTOP)
//     Sección de pasos: [data-scrolly] con hijos [data-scrolly-step]
// --------------------------------------------------------------------------
function initScrollytelling() {
  const section = document.querySelector("[data-scrolly]");
  if (!section) return;

  mm.add(
    "(min-width: 1024px) and (min-height: 660px)",
    () => {
      if (prefersReducedMotion()) return;
      const cards = section.querySelectorAll("[data-scrolly-step]");
      if (cards.length < 2) return;
      // Si la sección no cabe en la pantalla (pantallas bajas), se omite el
      // pin y la sección queda estática — mejor corto que cortado.
      if (section.offsetHeight > window.innerHeight - 96) return;

      gsap.set(cards, { opacity: 0.45, scale: 0.95 });
      const total = cards.length + 0.5;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top+=84",
          end: "+=110%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          onUpdate(self) {
            const idx = Math.min(
              cards.length - 1,
              Math.floor(self.progress * total),
            );
            cards.forEach((card, i) => {
              card.classList.toggle("is-active", i === idx);
              card.classList.toggle("is-done", i < idx);
            });
          },
        },
      });
      cards.forEach((card, i) => {
        tl.to(card, { opacity: 1, scale: 1, duration: 1, ease: "power2.out" }, i);
      });
      tl.to({}, { duration: 0.5 }); // respiro antes de liberar el pin

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        cards.forEach((c) => {
          c.classList.remove("is-active", "is-done");
          gsap.set(c, { clearProps: "all" });
        });
      };
    },
  );
}

// --------------------------------------------------------------------------
// F · PARALLAX SUAVE en manchas decorativas (data-parallax) — SOLO DESKTOP
// --------------------------------------------------------------------------
function initParallax() {
  const els = Array.from(document.querySelectorAll("[data-parallax]"));
  if (!els.length) return;
  mm.add("(min-width: 1024px)", () => {
    if (prefersReducedMotion()) return;
    const tweens = els.map((el) => {
      const amount = parseFloat(el.getAttribute("data-parallax") || "40");
      return gsap.to(el, {
        y: amount,
        ease: "none",
        scrollTrigger: {
          trigger: el.closest("section") || el,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    });
    return () => tweens.forEach((t) => t.scrollTrigger?.kill());
  });
}

// --------------------------------------------------------------------------
// F · BENTO SPOTLIGHT: gradiente radial que sigue al cursor (delegado)
// --------------------------------------------------------------------------
function initSpotlight() {
  if (window.matchMedia("(hover: none)").matches) return;
  const onMove = (e) => {
    if (!(e.target instanceof Element)) return;
    const card = e.target.closest("[data-spotlight]");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };
  document.addEventListener("pointermove", onMove, { passive: true });
  extraCleanups.push(() =>
    document.removeEventListener("pointermove", onMove),
  );
}

// --------------------------------------------------------------------------
// G · GLASSMORPHISM: barra de navegación flotante al hacer scroll
// --------------------------------------------------------------------------
function initGlassHeader() {
  const header = document.querySelector("[data-site-header]");
  if (!header || header.__glass) return;
  header.__glass = true;

  let ticking = false;
  const update = () => {
    ticking = false;
    header.setAttribute("data-glass", String(window.scrollY > 24));
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  extraCleanups.push(() => {
    window.removeEventListener("scroll", onScroll);
    delete header.__glass;
  });
  update();
}

// --------------------------------------------------------------------------
// Contadores de métricas (data-counter): "20+" → cuenta hasta 20 y añade "+"
// --------------------------------------------------------------------------
function initCounters() {
  document.querySelectorAll("[data-counter]").forEach((el) => {
    const raw = (el.textContent || "").trim();
    const match = raw.match(/^(\D*)(\d[\d.,]*)(.*)$/);
    if (!match) return;
    const [, pre, num, post] = match;
    const target = parseFloat(num.replace(",", "."));
    if (!isFinite(target) || target <= 0) return;
    const decimals = (num.split(".")[1] || "").length;
    const state = { v: 0 };
    gsap.to(state, {
      v: target,
      duration: 1.4,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate() {
        el.textContent = `${pre}${state.v.toFixed(decimals)}${post}`;
      },
    });
  });
}

// --------------------------------------------------------------------------
// Mantenimiento de ScrollTrigger: contenido dinámico cambia la altura
// --------------------------------------------------------------------------
function initRefreshHooks() {
  // FAQ <details>: al abrir/cerrar cambia la altura de la página
  const onToggle = () => {
    clearTimeout(window.__stRefreshT);
    window.__stRefreshT = setTimeout(() => ScrollTrigger.refresh(), 250);
  };
  document.addEventListener("toggle", onToggle, true);

  const onLoad = () => ScrollTrigger.refresh();
  window.addEventListener("load", onLoad);

  extraCleanups.push(() => {
    document.removeEventListener("toggle", onToggle, true);
    window.removeEventListener("load", onLoad);
  });
}

// --------------------------------------------------------------------------
// Ciclo de vida de la página
// --------------------------------------------------------------------------
function bootPage() {
  if (booted) return;
  booted = true;

  try {
    mm = gsap.matchMedia();

    // IMPORTANTE (API de GSAP): con un objeto de condiciones, el callback solo
    // se dispara si AL MENOS UNA condición coincide. isDesktop + isMobile
    // cubren todos los tamaños de pantalla, por lo que el callback corre
    // siempre y luego ramificamos por dentro.
    mm.add(
      {
        isDesktop: "(min-width: 1024px)",
        isMobile: "(max-width: 1023.98px)",
        reduceMotion: REDUCE_QUERY,
      },
      (context) => {
        const { reduceMotion } = context.conditions;
        if (reduceMotion) {
          // Accesibilidad: estados estáticos limpios, cero movimiento
          return;
        }
        initLenis();
        initReveals();
        initCounters();
        initSplitText();
        initScrollytelling();
        initParallax();
        initRefreshHooks();
        initWatchdog();
      },
    );

    // Spotlight y glass header son micro-interacciones (no movimiento
    // continuo): corren incluso si el SO no reporta preferencia de movimiento.
    initSpotlight();
    initGlassHeader();
  } catch {
    // Si algo falla, la página se muestra estática y completa
    destroyPage();
    document.documentElement.classList.remove("anim-boot");
  }
}

function destroyPage() {
  extraCleanups.forEach((fn) => {
    try {
      fn();
    } catch {
      /* noop */
    }
  });
  extraCleanups = [];
  try {
    mm?.revert();
  } catch {
    /* noop */
  }
  mm = null;
  booted = false;
  document.documentElement.classList.remove("anim-boot");
}

// 1. Compatibilidad con View Transitions (<ClientRouter />)
document.addEventListener("astro:before-swap", destroyPage);
document.addEventListener("astro:page-load", bootPage);

// 2. Fallback para sitio multipágina estático (sin ClientRouter)
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootPage);
} else {
  bootPage();
}
