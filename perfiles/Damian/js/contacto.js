"use strict";

const contactForm = document.querySelector("#formulario-contacto");
const contactStatus = document.querySelector("#estado-contacto");
const contactName = document.querySelector("#nombre-contacto");
const contactEmail = document.querySelector("#correo-contacto");
const contactMessage = document.querySelector("#mensaje-contacto");

for (const field of [contactName, contactMessage]) {
  field.addEventListener("input", () => field.setCustomValidity(""));
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = contactName.value.trim();
  const email = contactEmail.value.trim();
  const message = contactMessage.value.trim();
  contactName.setCustomValidity(name ? "" : "Escribe tu nombre.");
  contactMessage.setCustomValidity(message ? "" : "Escribe un mensaje.");
  if (!contactForm.reportValidity()) return;

  const recipient = document.querySelector(".contact-links a").getAttribute("href");
  const subject = encodeURIComponent("Contacto desde el portafolio");
  const body = encodeURIComponent(`Hola, Juan:\r\n\r\n${message}\r\n\r\n${name}\r\n${email}`);
  contactStatus.textContent = "Si tu aplicación de correo abrió el borrador, revísalo y envíalo desde ahí.";
  window.location.href = `${recipient}?subject=${subject}&body=${body}`;
});
