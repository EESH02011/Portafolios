'use strict';
const form=document.querySelector('#contact-form');
const status=document.querySelector('#form-status');
if(profile.email)status.textContent='El formulario abre tu aplicación de correo para que puedas revisar y enviar el mensaje.';
form.addEventListener('submit', event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const data=new FormData(form);
  const name=String(data.get('sender')).trim(), email=String(data.get('email')).trim(), message=String(data.get('message')).trim();
  if(name.length<2||message.length<10){status.textContent='Escribe un nombre y un mensaje válido de al menos 10 caracteres.';return;}
  const body=`Nombre: ${name}\nCorreo: ${email}\n\n${message}`;
  if(profile.email){window.location.href=`mailto:${profile.email}?subject=${encodeURIComponent('Contacto desde el portafolio')}&body=${encodeURIComponent(body)}`;status.textContent='Revisa y envía el mensaje desde tu aplicación de correo. No se ha enviado automáticamente.';return;}
  const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='mensaje-portafolio.txt';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent='Mensaje preparado para descargar. No se ha enviado: falta configurar el correo profesional.';
});
