"use strict";

const transformButton = document.querySelector("#ejecutar-etl");
const transformedRecord = document.querySelector("#resultado-etl");

transformButton.addEventListener("click", () => {
  const record = { product: " Cuaderno ", quantity: 2, unitPrice: 35 };
  const formatMoney = new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN"
  });
  const total = formatMoney.format(record.quantity * record.unitPrice);
  transformedRecord.textContent = `${record.product.trim()} · ${record.quantity} piezas · ${total} MXN`;
});

const agendaForm = document.querySelector("#demo-agenda");
const eventName = document.querySelector("#evento");
const eventDate = document.querySelector("#fecha");
const eventList = document.querySelector("#lista-eventos");
const dateFormat = new Intl.DateTimeFormat("es-MX", { dateStyle: "medium", timeZone: "UTC" });
const events = [];

eventName.addEventListener("input", () => eventName.setCustomValidity(""));
agendaForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = eventName.value.trim();
  eventName.setCustomValidity(title ? "" : "Escribe el nombre del evento.");
  if (!agendaForm.reportValidity()) return;

  events.push({ title, date: eventDate.value });
  events.sort((first, second) => first.date.localeCompare(second.date));
  eventList.replaceChildren(...events.map(({ title, date }) => {
    const entry = document.createElement("li");
    entry.textContent = `${dateFormat.format(new Date(date))} · ${title}`;
    return entry;
  }));
  agendaForm.reset();
  eventName.focus();
});
