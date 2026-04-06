const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

const customSelect = document.getElementById("customSelect");
const selectTrigger = document.getElementById("selectTrigger");
const selectedValue = document.getElementById("selectedValue");
const servicioInput = document.getElementById("servicio");
const customOptions = document.querySelectorAll(".custom-option");

/* =========================
   MENÚ MÓVIL
========================= */
if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", () => {
    mobileNav.classList.toggle("show");
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("show");
    });
  });
}

/* =========================
   LINK ACTIVO EN NAV
========================= */
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

const setActiveLink = () => {
  let currentId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;

    if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    const href = link.getAttribute("href");

    if (href === `#${currentId}`) {
      link.classList.add("active");
    }
  });
};

window.addEventListener("scroll", setActiveLink);
window.addEventListener("load", setActiveLink);

/* =========================
   SELECTOR PERSONALIZADO
========================= */
if (customSelect && selectTrigger && selectedValue && servicioInput) {
  selectTrigger.addEventListener("click", () => {
    const isOpen = customSelect.classList.contains("open");
    customSelect.classList.toggle("open");
    selectTrigger.setAttribute("aria-expanded", String(!isOpen));
  });

  customOptions.forEach((option) => {
    option.addEventListener("click", () => {
      const value = option.dataset.value || "";

      customOptions.forEach((item) => item.classList.remove("active"));
      option.classList.add("active");

      selectedValue.textContent = value;
      servicioInput.value = value;

      customSelect.classList.remove("open");
      selectTrigger.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    if (!customSelect.contains(event.target)) {
      customSelect.classList.remove("open");
      selectTrigger.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      customSelect.classList.remove("open");
      selectTrigger.setAttribute("aria-expanded", "false");
    }
  });
}

/* =========================
   FORMULARIO -> WHATSAPP
========================= */
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre")?.value.trim() || "";
    const correo = document.getElementById("correo")?.value.trim() || "";
    const servicio = document.getElementById("servicio")?.value.trim() || "";
    const mensaje = document.getElementById("mensaje")?.value.trim() || "";

    if (!nombre || !correo || !servicio || !mensaje) {
      if (formMessage) {
        formMessage.textContent = "Por favor completa todos los campos.";
        formMessage.style.color = "#b23b3b";
      }
      return;
    }

    const numeroWhatsapp = "51930783601";

    const texto =
      `Hola, quiero agendar una cita en Reach Beauty Studio.\n\n` +
      `Nombre: ${nombre}\n` +
      `Correo: ${correo}\n` +
      `Servicio de interés: ${servicio}\n` +
      `Mensaje: ${mensaje}`;

    const url = `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(texto)}`;

    if (formMessage) {
      formMessage.textContent = "Redirigiendo a WhatsApp...";
      formMessage.style.color = "#8e6247";
    }

    window.open(url, "_blank");
  });
}

/* =========================
   AÑO DINÁMICO EN FOOTER
========================= */
const currentYearElement = document.getElementById("currentYear");

if (currentYearElement) {
  currentYearElement.textContent = new Date().getFullYear();
}