/* eslint-disable no-unused-vars */

let ventana;

function abrirVentana() {
  //abrir ventana emergente

  ventana = window.open("", "", "width=400, height=200");

  //escirbir contenido en la ventana

  //ventana.document.write("<h2>Hola esta es una ventana emergente.</h2>");
  //ventana.document.write("<p>Puedes cerrarme antes de 3 segundos.</p>");

  //cerrar automaticamente depues de 3 segundo

  setTimeout(function () {
    if (ventana && !ventana.closed) {
      ventana.close();
    }
  }, 3000);
}
