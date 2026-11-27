/* eslint-disable no-unused-vars */
//comprobamos primero si el navegador soporta la API DE GEOLOCALIZACION

if ("geolocation" in navigator) {
  //solicitamos la posicion actual del usuario
  navigator.geolocation.getCurrentPosition(
    //1. Callback de exito. se ejecuta si el usuario acepta compartir su ubicacion

    function (posicion) {
      let latitud = posicion.coords.latitude;
      let longitud = posicion.coords.longitude;
      let precision = posicion.coords.accuracy;

      alert(
        "---UBICACION OBTENIDA----\n\n" +
          "Latitud: " +
          latitud +
          "\nLongitud: " +
          longitud +
          "\nPrecision aproximada: " +
          precision +
          " metros",
      );
    },

    function (error) {
      alert(
        "Error al obtener la ubicacion (" + error.code + "): " + error.message,
      );
    },
  );
} else {
  alert("Tu navegador no soporta la geolocalizacion.");
}
