// Mobile navigation: toggle, close after selection, and support Escape.
const menuButton = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".mobile-nav");

function closeMobileNav() {
  if (!menuButton || !mobileNav) return;
  mobileNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}

if (menuButton && mobileNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  mobileNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMobileNav();
  });
}

// Opens the browser print dialog; choose "Save as PDF" to export the CV.
document.getElementById("printResume")?.addEventListener("click", event => {
  event.preventDefault();
  window.print();
});

// Small, accessible confirmation message used by copy actions.
const toast = document.querySelector(".interaction-toast");
let toastTimeout;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimeout);
  toastTimeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

// Copy the contact email without changing the existing mail link.
document.querySelectorAll("[data-copy-email]").forEach(button => {
  button.addEventListener("click", async () => {
    const email = button.dataset.copyEmail;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "absolute";
        field.style.left = "-9999px";
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        if (!copied) throw new Error("Copy was not available");
      }
      showToast("Email address copied");
    } catch (error) {
      showToast("Copy unavailable — please select the email address");
    }
  });
});

// Back-to-top control appears after the visitor scrolls down.
const backToTop = document.querySelector(".back-to-top");
function updateBackToTop() {
  if (!backToTop) return;
  backToTop.classList.toggle("is-visible", window.scrollY > 450);
}
window.addEventListener("scroll", updateBackToTop, { passive: true });
updateBackToTop();
backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
});

// Highlight the navigation link for the section currently in view.
const navigationTargets = [
  { id: "portfolio", element: document.querySelector(".hero") },
  { id: "about", element: document.getElementById("about") },
  { id: "work", element: document.getElementById("work") },
  { id: "contact", element: document.getElementById("contact") },
  { id: "resume", element: document.getElementById("resume") }
].filter(item => item.element);

function updateActiveNavigation() {
  const marker = window.scrollY + Math.min(window.innerHeight * 0.35, 260);
  let activeId = "portfolio";
  navigationTargets.forEach(item => {
    if (item.element.getBoundingClientRect().top + window.scrollY <= marker) activeId = item.id;
  });
  document.querySelectorAll('.desktop-nav a[href^="#"], .mobile-nav a[href^="#"]').forEach(link => {
    const active = link.getAttribute("href") === `#${activeId}`;
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateActiveNavigation, { passive: true });
window.addEventListener("resize", updateActiveNavigation);
updateActiveNavigation();

// Reveal major sections, CV blocks, and project cards as they enter the viewport.
const revealItems = document.querySelectorAll(
  ".about-section, .work-section, .contact-section, .resume-block, .project-card"
);
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  revealItems.forEach(item => item.classList.add("reveal-on-scroll"));
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealItems.forEach(item => revealObserver.observe(item));
}
