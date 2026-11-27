/* eslint-disable no-unused-vars */
//funcion que gestiona el error preguntando al usuario mediante confirm().
//si pulsa "Cancelar" (false), redirige a la pagina de error

function gestionarError() {
  //presentamos la ventana de confirmacion
  let continuar = confirm(
    "Ha ocurrido un error inesperado. ¿Deseas continuar en la página actual?",
  );

  //si el usuario contesta que NO (PULSA -> DEVUELVE FALSE)

  if (!continuar) {
    //redirigimos a la pagina de error usando location.
    window.location.assign("error.html");
    //tambien es valido usar " window.location.href =  'error.html '"
  } else {
    alert("Has decidido permanecer en la página actual.");
  }
}
