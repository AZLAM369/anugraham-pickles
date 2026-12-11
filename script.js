// Add your WhatsApp number in international format, without + or spaces.
// Example format for India: 919876543210
const WHATSAPP_NUMBER = "";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll("#mainNav a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const whatsappLink = document.getElementById("whatsappLink");
whatsappLink.addEventListener("click", (event) => {
  if (!WHATSAPP_NUMBER) {
    event.preventDefault();
    alert("Please add your Anugraham Pickles WhatsApp number in script.js first.");
    return;
  }
  const message = encodeURIComponent("Hello Anugraham Pickles! I'd like to know more about your products and availability.");
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
});

// Gentle reveal effect as sections enter the viewport.
const revealItems = document.querySelectorAll(".product-card, .intro-grid, .promise-copy, .promise-art");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
}
