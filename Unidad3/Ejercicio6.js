/* eslint-disable no-unused-vars */

//pedir datos al usuario
let datos = prompt("Introduce el nombre y los dos apellidos: ");

if (datos !== null) {
  let partes = datos.trim().split(/\s+/);

  // Comprobamos que haya exactamente 3 palabras (1 nombre + 2 apellidos)
  if (partes.length !== 3) {
    alert(
      "Error: Debes introducir exactamente 1 nombre y 2 apellidos separados por espacios.",
    );
  } else {
    let nombre = partes[0];
    let apellido1 = partes[1];
    let apellido2 = partes[2];
    let nombreCompleto = `${nombre} ${apellido1} ${apellido2}`;

    let longitudConEspacios = nombreCompleto.length;
    let longitudSinEspacios =
      nombre.length + apellido1.length + apellido2.length;

    //3. en minuscula y mayuscula
    let enMinuscula = nombreCompleto.toLocaleLowerCase();
    let enMayuscula = nombreCompleto.toLocaleUpperCase();
    // 4. Propuestas de nombre de usuario habituales
    // Ejemplo A: inicial del nombre + apellido1 + inicial apellido2 (en minúsculas)

    let usuario1 = (nombre[0] + apellido1 + apellido2[0]).toLocaleLowerCase();
    let usuario2 = (
      nombre.slice(0, 3) +
      apellido1.slice(0, 3) +
      apellido2.slice(0, 3)
    ).toLocaleUpperCase();

    // Mostramos todos los resultados
    alert(
      `--- DATOS ANALIZADOS ---\n` +
        `• Nombre: ${nombre}\n` +
        `• Primer apellido: ${apellido1}\n` +
        `• Segundo apellido: ${apellido2}\n\n` +
        `• Longitud total (con espacios): ${longitudConEspacios} caracteres\n` +
        `• Longitud total (sin espacios): ${longitudSinEspacios} letras\n\n` +
        `• En minúsculas: ${enMinuscula}\n` +
        `• En mayúsculas: ${enMayuscula}\n\n` +
        `• Propuesta usuario 1: ${usuario1}\n` +
        `• Propuesta usuario 2: ${usuario2}`,
    );
  }
}
