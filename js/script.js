const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  observer.observe(element);
});

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

navigation?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});


document.querySelectorAll(".shine-text").forEach((element) => {
  const layer = element.querySelector(".shine-layer");

  if (!layer) return;

  element.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "touch") return;
    element.classList.add("is-hovering");
  });

  element.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;

    const rect = element.getBoundingClientRect();

    layer.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
    layer.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
  });

  element.addEventListener("pointerleave", () => {
    element.classList.remove("is-hovering");
  });
});