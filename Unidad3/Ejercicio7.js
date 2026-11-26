/* eslint-disable no-unused-vars */
/*function fechaActual() {
  let fechaHoy = new Date();
  alert(
    "La fecha Actual es (setTimeout): " + fechaHoy.toLocaleDateString("es-ES"),
  );
}

Window.setTimeout(fechaActual(), 3000);*/

let idIntervalo = window.setInterval(function () {
  let fechaActual = new Date();
  alert("La fecha actual es: " + fechaActual.toLocaleDateString("es-ES"));

  Window.clearInterval(idIntervalo);
}, 3000);
