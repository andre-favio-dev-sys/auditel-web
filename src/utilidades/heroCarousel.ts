// src/utilidades/heroCarousel.ts

type El = HTMLElement;

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined"
    && window.matchMedia
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function setAttr(el: Element | null, name: string, value: string) {
  if (!el) return;
  el.setAttribute(name, value);
}

function setActiveFlag(el: Element, active: boolean) {
  el.setAttribute("data-active", active ? "true" : "false");
}

function initHeroCarousel(root: El) {
  // Evitar inicializar 2 veces (pasa si el script corre más de una vez)
  if (root.dataset.heroInit === "true") return;
  root.dataset.heroInit = "true";

  const slides = Array.from(root.querySelectorAll<El>("[data-slide]"));
  const contents = Array.from(root.querySelectorAll<El>("[data-content]"));
  const pills = Array.from(root.querySelectorAll<HTMLButtonElement>("[data-pill]"));

  const btnPrev = root.querySelector<HTMLButtonElement>(".hero-prev");
  const btnNext = root.querySelector<HTMLButtonElement>(".hero-next");

  if (!slides.length || !contents.length || !pills.length) return;

  // Index inicial: busca el primero con data-active="true"
  let index = Math.max(
    slides.findIndex((s) => s.getAttribute("data-active") === "true"),
    0
  );

  let timer: number | null = null;

  const sync = () => {
    slides.forEach((el, i) => setActiveFlag(el, i === index));

    contents.forEach((el, i) => {
      const active = i === index;
      setActiveFlag(el, active);
      setAttr(el, "aria-hidden", active ? "false" : "true");
    });

    pills.forEach((el, i) => {
      const active = i === index;
      setActiveFlag(el, active);
      setAttr(el, "aria-current", active ? "true" : "false");
    });

    // Mantener visible el pill activo (especialmente en móvil)
    const activePill = pills[index];
    if (activePill) {
      activePill.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  const go = (next: number) => {
    index = (next + slides.length) % slides.length;
    sync();
  };

  const stop = () => {
    if (timer !== null) {
      window.clearInterval(timer);
      timer = null;
    }
  };

  const start = () => {
    stop();
    // autoplay opcional (puedes cambiar 7000 o apagarlo comentando start())
    timer = window.setInterval(() => go(index + 1), 5000);
  };

  // Click en pills
  pills.forEach((p, i) => {
    p.addEventListener("click", () => {
      go(i);
      start();
    });
  });

  // Flechas (si existen en el HTML)
  btnPrev?.addEventListener("click", () => {
    go(index - 1);
    start();
  });

  btnNext?.addEventListener("click", () => {
    go(index + 1);
    start();
  });

  // Pausar al hover
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);

  // Init
  sync();
  start();
}

export function initAllHeroCarousels() {
  const roots = Array.from(document.querySelectorAll<El>("[data-hero]"));
  roots.forEach(initHeroCarousel);
}