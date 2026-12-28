// CONFIGURATION : remplacez le numéro ci-dessous par le numéro WhatsApp du cabinet.
const WHATSAPP_NUMBER = "22891635456"; // Format international sans + ni espaces, ex. 228XXXXXXXX

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  menuButton.textContent = opened ? "Fermer" : "Menu";
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "Menu";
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
  window.location.href = "mailto:alimo00@gmail.com?cc=directionatcinfo2@gmail.com&subject=" + subject + "&body=" + encodeURIComponent(message);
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
