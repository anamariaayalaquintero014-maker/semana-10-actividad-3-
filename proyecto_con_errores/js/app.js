const year = document.getElementById("year");
const reservationForm = document.getElementById("reservationForm");
const mensajeReserva = document.getElementById("mensajeReserva");

year.textContent = new Date().getFullYear();

function reservarMesa() {
  document.getElementById("reservas").scrollIntoView({
    behavior: "smooth"
  });
}

function cambiarTema() {
  document.body.classList.toggle("blue-theme");
}

reservationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const personas = document.getElementById("personas").value;
  const fecha = document.getElementById("fecha").value;

  if (!nombre || !telefono || !personas || !fecha) {
    mensajeReserva.textContent = "Por favor completa todos los campos.";
    return;
  }

  if (telefono.length < 7) {
    mensajeReserva.textContent = "El teléfono no parece válido.";
    return;
  }

  mensajeReserva.textContent = `Reserva confirmada para ${nombre}, ${personas} persona(s), el día ${fecha}.`;
  reservationForm.reset();
});