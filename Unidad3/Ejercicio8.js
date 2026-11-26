/* eslint-disable no-unused-vars */

//pedir datos al Usuario
let entrada = prompt(
  "Introduce tus datos en el fomrato: \nnombre:apellidos:telefono:email:codigoPostal",
);

//comprobamos que el Usuario no haya pulsado cancelar
if (entrada !== null) {
  let datos = entrada.split(":");

  //vereficamos que sa haya introducido exactamente 5 campus seperados por dos puntos

  if (datos.length !== 5) {
    alert(
      "Error: El formato debe tener exactamente 5 campos separados por dos puntos (:).",
    );
  } else {
    //extraemos y limpiamos posibles espacios sobrantes

    let nombre = datos[0].trim();
    let apellidos = datos[1].trim();
    let telefono = datos[2].trim();
    let email = datos[3].trim();
    let codigoPostal = datos[4].trim();

    //extraemos el servidor del email(la parte a la derecha del @)
    let partesEmail = email.slice("@");
    let servidor =
      partesEmail.length === 2 ? partesEmail[1] : "Formato No valido";

    //Mostramos los resultados
    alert(
      `--- DATOS EXTRAÍDOS ---\n` +
        `• Código postal: ${codigoPostal}\n` +
        `• Apellidos: ${apellidos}\n` +
        `• Email: ${email}\n` +
        `• Servidor del email: ${servidor}\n` +
        `• Teléfono: ${telefono}`,
    );
  }
}
