// Used Google for idea and applied it using Copilot

document.documentElement.classList.add("js");

const revealGroups = [
  [".hero-copy", "left"],
  [".hero-art", "right"],
  [".section-heading", "up"],
  [".review-card", "up"],
  [".about-strip", "up"],
  [".contact-form", "up"],
  [".page-image", "up"],
  [".contact-section", "up"]
];

revealGroups.forEach(([selector, direction]) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.dataset.reveal = direction;

    if (selector === ".review-card") {
      element.style.setProperty("--reveal-delay", `${index * 90}ms`);
    }
  });
});

const revealElements = document.querySelectorAll("[data-reveal]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}
