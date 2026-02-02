// src/utilidades/heroCarousel.ts
type Root = HTMLElement;

const qsa = <T extends Element>(root: ParentNode, sel: string) =>
  Array.from(root.querySelectorAll(sel)) as T[];

const qs = <T extends Element>(root: ParentNode, sel: string) =>
  root.querySelector(sel) as T | null;

function setActiveAttr(el: Element | null, active: boolean) {
  if (!el) return;
  el.setAttribute("data-active", active ? "true" : "false");
}

export function initHeroCarousel(root: Root) {
  const slides = qsa<HTMLElement>(root, "[data-slide]");
  const contents = qsa<HTMLElement>(root, "[data-content]");
  const pills = qsa<HTMLElement>(root, "[data-pill]");

  const btnPrev = qs<HTMLButtonElement>(root, ".hero-prev");
  const btnNext = qs<HTMLButtonElement>(root, ".hero-next");
  const heroLinks = qsa<HTMLAnchorElement>(root, "[data-hero-link]");

  if (!slides.length || !contents.length || !pills.length) return;

  let index = 0;
  let timer: number | null = null;

  function sync() {
    slides.forEach((el, i) => setActiveAttr(el, i === index));

    contents.forEach((el, i) => {
      const active = i === index;
      setActiveAttr(el, active);
      el.setAttribute("aria-hidden", active ? "false" : "true");
    });

    pills.forEach((el, i) => {
      const active = i === index;
      setActiveAttr(el, active);
      el.setAttribute("aria-current", active ? "true" : "false");
    });

    pills[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }

  function go(next: number) {
    index = (next + slides.length) % slides.length;
    sync();
  }

  function stop() {
    if (timer) window.clearInterval(timer);
    timer = null;
  }

  function start() {
    stop();
    timer = window.setInterval(() => go(index + 1), 7000);
  }

  btnPrev?.addEventListener("click", () => { go(index - 1); start(); });
  btnNext?.addEventListener("click", () => { go(index + 1); start(); });

  pills.forEach((p, i) => {
    p.addEventListener("click", () => { go(i); start(); });
  });

  heroLinks.forEach((a) => {
    a.addEventListener("click", (e) => {
      e.preventDefault();
      go(index + 1);
      start();
    });
  });

  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);

  // Init
  sync();
  start();
}

export function initAllHeroCarousels(selector = "[data-hero]") {
  const roots = Array.from(document.querySelectorAll(selector)) as Root[];
  roots.forEach(initHeroCarousel);
}