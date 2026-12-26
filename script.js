// CONFIGURATION : remplacez le numéro ci-dessous par le numéro WhatsApp du cabinet.
const WHATSAPP_NUMBER = ""; // Format international sans + ni espaces, ex. 228XXXXXXXX

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(opened));
  menuButton.textContent = opened ? "✕" : "☰";
});
document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!WHATSAPP_NUMBER) {
    alert("Le formulaire est prêt. Pour activer l'envoi WhatsApp, ajoutez le numéro du cabinet dans le fichier script.js (WHATSAPP_NUMBER).");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = `Bonjour ATC INFO,\n\nJe m'appelle ${data.get("name")}.\nTéléphone : ${data.get("phone")}.\nFormation souhaitée : ${data.get("subject")}.\n\nMessage : ${data.get("message")}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});