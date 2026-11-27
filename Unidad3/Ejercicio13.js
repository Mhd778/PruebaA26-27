/* eslint-disable no-unused-vars */

let ventana;
let intervalo;

let x = 100;
let y = 100;

let dx = 10;
let dy = 10;

function crear() {
  //comprobamos que la ventan ya existe o cerrada
  if (!ventana || ventana.closed) {
    ventana = window.open("", "", "width=500,height=200");

    if (!ventana) {
      alert("El navegador ha bloqueado la ventana emergente");
      return;
    }

    ventana.document.write("<h2>Ventana en movimiento</h2>");
  }
  //evitar crear varios intervalos
  clearInterval(intervalo);

  //mover la ventana cada 100 milisegundos
  intervalo = setInterval(function () {
    x = x + dx;
    y = y + dy;

    //calcular los limites de la pantalla
    let maxX = screen.availWidth - ventana.outerWidth;
    let maxY = screen.availHeight - ventana.outerHeight;

    //Rebotar en la esquina drecha
    if (x >= maxX) {
      x = maxX;
      dx = -10;
    }

    //Rebotar en la esquina izquierda
    if (x <= 0) {
      x = 0;
      dx = 10;
    }

    //Rebotar en la parte inferior
    if (y >= maxY) {
      y = maxY;
      dy = -10;
    }

    //Rebotar en la parte superior
    if (y <= 0) {
      y = 0;
      dy = 10;
    }

    //cambiar la posicion de la ventana
    ventana.moveTo(x, y);
  }, 100);
}

function parar() {
  clearInterval(intervalo);
}

function borrar() {
  clearInterval(intervalo);

  if (ventana && !ventana.closed) {
    ventana.close();
  }

  ventana = null;
}
