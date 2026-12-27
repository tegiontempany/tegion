// Ícones, animações e ano atual
if (window.lucide) lucide.createIcons();
if (window.AOS) AOS.init({ duration: 900, once: true, offset: 70 });

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Alternância de tema claro/escuro
const themeToggleBtn = document.getElementById("themeToggle");
if (themeToggleBtn) {
  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
}

// Menu mobile
const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
  });
}

// Pré-selecionar produto nos cards e rolar até o formulário
document.querySelectorAll(".js-select-service").forEach((btn) => {
  btn.addEventListener("click", () => {
    const service = btn.getAttribute("data-service");
    const select = document.getElementById("serviceSelect");
    if (select && service) {
      select.value = service;
    }
    const contactSection = document.getElementById("contato");
    if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" });
  });
});

// Máscara dinâmica de telefone BR
const phoneInput = document.getElementById("phoneInput");
if (phoneInput) {
  phoneInput.addEventListener("input", (e) => {
    let value = e.target.value.replace(/\D/g, "").substring(0, 11);
    if (value.length > 10) {
      value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
    } else if (value.length > 5) {
      value = value.replace(/^(\d{2})(\d{4})(\d{0,4})$/, "($1) $2-$3");
    } else if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d{0,5})$/, "($1) $2");
    } else if (value.length > 0) {
      value = value.replace(/^(\d{0,2})$/, "($1");
    }
    e.target.value = value;
  });
}

// Botão "Chamar no Zap" usando os dados preenchidos no formulário
const whatsappSubmitBtn = document.getElementById("whatsappSubmitBtn");
if (whatsappSubmitBtn) {
  whatsappSubmitBtn.addEventListener("click", () => {
    const name = document.getElementById("nameInput")?.value.trim() || "";
    const service = document.getElementById("serviceSelect")?.value || "Sistemas Tegion";
    const message = document.getElementById("messageInput")?.value.trim() || "";
    const text =
      `Olá, Tegion!${name ? ` Me chamo *${name}*.` : ""}\n` +
      `Tenho interesse em: *${service}*.\n` +
      `${message ? `Detalhes: ${message}` : ""}`;
    window.open(`https://wa.me/5521973769990?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
  });
}

// Lightbox para ampliar prints reais dos sistemas
const lightbox = document.getElementById("imgLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");

document.querySelectorAll(".js-zoom-img").forEach((img) => {
  img.addEventListener("click", () => {
    if (lightbox && lightboxImg) {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt || "Preview do sistema";
      lightbox.classList.remove("hidden");
    }
  });
});

if (lightbox && closeLightbox) {
  closeLightbox.addEventListener("click", () => lightbox.classList.add("hidden"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.classList.add("hidden");
  });
}
