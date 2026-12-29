// CONFIGURATION : remplacez le numéro ci-dessous par le numéro WhatsApp du cabinet.
const WHATSAPP_NUMBER = "22891635456"; // Format international sans + ni espaces, ex. 228XXXXXXXX

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  // L’icône à trois barres est animée par aria-expanded en CSS.
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  // Conserve les trois barres du bouton hamburger.
}));
document.getElementById("year").textContent = new Date().getFullYear();

function buildContactMessage() {
  const form = document.getElementById("contactForm");
  if (!form.reportValidity()) return null;
  const data = new FormData(form);
  return ["Bonjour ATC INFO,", "", "Nom : " + data.get("name"), "Téléphone : " + data.get("phone"), "Formation souhaitée : " + data.get("subject"), "", "Message : " + data.get("message")].join("\n");
}
document.getElementById("emailSubmit").addEventListener("click", () => {
  const message = buildContactMessage();
  if (!message) return;
  const subject = encodeURIComponent("Demande de renseignement - ATC INFO");
  window.location.href = "mailto:directionatcinfo2@gmail.com?cc=alimo00@gmail.com&subject=" + subject + "&body=" + encodeURIComponent(message);
});
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!WHATSAPP_NUMBER) {
    alert("Le formulaire est prêt. Pour activer l'envoi WhatsApp, ajoutez le numéro du cabinet dans le fichier script.js (WHATSAPP_NUMBER).");
    return;
  }
  const message = buildContactMessage();
  if (!message) return;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

// En-tête fixe qui se masque en descendant et réapparaît en remontant.
const siteHeader = document.querySelector(".header");
let previousScrollY = window.scrollY;
let scrollTicking = false;

function updateHeaderVisibility() {
  const currentScrollY = window.scrollY;
  const scrollingDown = currentScrollY > previousScrollY;
  if (currentScrollY < 100 || !scrollingDown) {
    siteHeader.classList.remove("header-hidden");
  } else if (scrollingDown && currentScrollY > 160 && !nav.classList.contains("open")) {
    siteHeader.classList.add("header-hidden");
  }
  previousScrollY = currentScrollY;
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateHeaderVisibility);
    scrollTicking = true;
  }
}, { passive: true });

// Les liens d'ancrage tiennent compte de la hauteur de l'en-tête fixe.
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", event => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    const headerHeight = siteHeader.getBoundingClientRect().height;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
    siteHeader.classList.remove("header-hidden");
  });
});


/* Animations d'apparition au défilement */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealGroups = [
    [".about-heading-copy", ".about-promise"],
    [".about-intro-copy"],
    [".about-services-heading", ".about-service"],
    [".section-heading > div", ".section-heading > p"],
    [".course-card"],
    [".statement-grid > div", ".benefit"],
    [".cta-inner > div", ".cta-inner > a"],
    [".contact-copy", ".contact-form"],
    [".contact-detail"],
    [".footer-brand-block", ".footer-column", ".footer-bottom"]
  ];
  revealGroups.forEach((selectors) => {
    const elements = document.querySelectorAll(selectors.join(","));
    elements.forEach((element, index) => {
      if (element.closest(".hero")) return;
      element.classList.add("scroll-reveal");
      element.style.setProperty("--reveal-delay", Math.min(index, 5) * 85 + "ms");
    });
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".scroll-reveal").forEach(element => element.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("motion-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });

  document.querySelectorAll(".scroll-reveal").forEach(element => revealObserver.observe(element));
})();
