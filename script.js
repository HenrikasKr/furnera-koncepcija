// Decorative ruler
const rulerNumbers = document.querySelector("#ruler-numbers");

if (rulerNumbers) {
  rulerNumbers.innerHTML = Array.from(
    { length: 40 },
    (_, index) => `<span>${index * 10}</span>`,
  ).join("");
}

// Image fallbacks
document.querySelectorAll(".image-frame img").forEach((image) => {
  const markBroken = () => image.classList.add("is-broken");

  image.addEventListener("error", markBroken);

  if (image.complete && image.naturalWidth === 0) {
    markBroken();
  }
});

// Mobile navigation
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".navigation-menu");

if (menuToggle && menu) {
  function setMenu(isOpen) {
    menu.classList.toggle("is-active", isOpen);
    menuToggle.classList.toggle("is-active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Uždaryti meniu" : "Atidaryti meniu",
    );
  }

  menuToggle.addEventListener("click", () => {
    setMenu(!menu.classList.contains("is-active"));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });
}

// Demo contact form — no submission endpoint is connected.
const contactForm = document.querySelector("#contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.querySelector("button").textContent = "Ačiū! Susisieksime.";
  });
}
