/* ========================================
   REVEAL — animações de entrada
======================================== */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
    observer.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

/* ========================================
   MENU MOBILE
======================================== */
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation?.classList.toggle("open") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Abrir menu");
  });
});

/* ========================================
   PROGRESSO DE LEITURA + CABEÇALHO
======================================== */
const progressBar = document.querySelector(".scroll-progress span");
const header = document.querySelector(".site-header");
let scrollTicking = false;

function updateScrollUI() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = `${Math.min(progress, 100)}%`;
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  window.requestAnimationFrame(updateScrollUI);
  scrollTicking = true;
}, { passive: true });
updateScrollUI();

/* ========================================
   LUZ CIANO QUE ACOMPANHA O MOUSE
======================================== */
document.querySelectorAll(".shine-text").forEach((element) => {
  const layer = element.querySelector(".shine-layer");
  if (!layer) return;

  element.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "touch" || reduceMotion) return;
    element.classList.add("is-hovering");
  });

  element.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch" || reduceMotion) return;
    const rect = element.getBoundingClientRect();
    layer.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    layer.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  });

  element.addEventListener("pointerleave", () => {
    element.classList.remove("is-hovering");
  });
});

/* Ano do rodapé */
const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
