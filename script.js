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



/* Petits éclats animés autour des grands titres et poussière lumineuse dans l'accueil */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) return;

  const titleSelectors = [
    '.hero-copy h1',
    '.about-heading-copy h2',
    '.about-promise h3',
    '.section-heading h2',
    '.course-content h3',
    '.contact-copy h2',
    '.cta-inner h2'
  ];

  titleSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach((title, titleIndex) => {
      if (title.querySelector('.atc-spark-layer')) return;
      title.classList.add('atc-spark-title');
      const layer = document.createElement('span');
      layer.className = 'atc-spark-layer';
      layer.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 5; i++) {
        const spark = document.createElement('span');
        spark.className = 'atc-spark';
        spark.style.setProperty('--spark-x', (8 + ((i * 37 + titleIndex * 13) % 88)) + '%');
        spark.style.setProperty('--spark-y', (-8 + ((i * 19) % 32)) + '%');
        spark.style.setProperty('--spark-size', (3 + (i % 3)) + 'px');
        spark.style.setProperty('--spark-time', (2.8 + (i % 3) * 0.7) + 's');
        spark.style.setProperty('--spark-delay', (i * 0.62 + titleIndex * 0.18) + 's');
        spark.style.setProperty('--spark-distance', (48 + (i % 3) * 24) + 'px');
        spark.style.setProperty('--spark-drift', ((i % 2 ? 1 : -1) * (8 + i * 3)) + 'px');
        layer.appendChild(spark);
      }
      title.appendChild(layer);
    });
  });
})();

/* Apparitions latérales façon slides au défilement */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const groups = [
    { selector: '.about-heading-copy', side: 'left' },
    { selector: '.software-panel', side: 'right' },
    { selector: '.float-card', side: 'right', delay: 120 },
    { selector: '.expertise-list li', side: 'left', delay: 55 },
    { selector: '.expertise-audience', side: 'right' },
    { selector: '.about-services', side: 'right' },
    { selector: '.about-promise', side: 'right' },
    { selector: '.about-intro-copy', side: 'left' },
    { selector: '.about-services-heading', side: 'left' },
    { selector: '.about-service', side: 'right', delay: 65 },
    { selector: '.section-heading > div', side: 'left' },
    { selector: '.section-heading > p', side: 'right' },
    { selector: '.course-card', side: 'left', delay: 100 },
    { selector: '.tool-logo-row > span', side: 'right', delay: 90 },
    { selector: '.software-logos .software-logo', side: 'right', delay: 75 },
    { selector: '.statement-grid > div', side: 'left', delay: 80 },
    { selector: '.benefit', side: 'right', delay: 70 },
    { selector: '.cta-inner > div', side: 'left' },
    { selector: '.cta-inner > a', side: 'right' },
    { selector: '.contact-copy', side: 'left' },
    { selector: '.contact-form', side: 'right' },
    { selector: '.contact-detail', side: 'left', delay: 70 },
    { selector: '.footer-brand-block', side: 'left' },
    { selector: '.footer-column', side: 'right', delay: 70 },
    { selector: '.footer-bottom', side: 'left' }
  ];
  groups.forEach(group => {
    document.querySelectorAll(group.selector).forEach((element, index) => {
      if (element.closest('.hero')) return;
      element.classList.add('scroll-reveal', 'reveal-' + group.side);
      element.style.setProperty('--reveal-delay', Math.min(index, 6) * (group.delay || 0) + 'ms');
    });
  });
  if (reduceMotion || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.scroll-reveal').forEach(el => el.classList.add('is-visible'));
    return;
  }
  document.body.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      // Réinitialise l'état hors écran : l'apparition se rejoue à chaque passage.
      entry.target.classList.toggle('is-visible', entry.isIntersecting);
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));
})();
