/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */

//1.pedimos los datos al usuario
let dia = Number(prompt("Introduce el dia: "));
let mes = Number(prompt("Introduce el mes: "));

//2. comprobamos los datos si son validos

if (dia < 1 || dia > 31 || mes < 0 || mes > 12) {
  alert("Error: Por favor, introduce un día y un mes válidos.");
} else {
  //obtenemos el año actual del sistema
  let fechaActual = new Date().getFullYear();

  let anioEnDomingo = [];

  //3. recorremos cada año desde el actual hasta el 2100

  for (let anio = fechaActual; anio < 2100; anio++) {
    // creamos objeto Date para el cumpleaños en ese año concreto
    let fechaCumple = new Date(anio, mes - 1, dia);

    //comprobamos qeu la fecha sea la indicada
    if (fechaCumple.getMonth() === mes - 1 && fechaCumple.getDay() === 0) {
      anioEnDomingo.push(anio);
    }
  }

  //4. Mostramos el resultado

  if (anioEnDomingo.length > 0) {
    alert(
      `Tu cumpleaños (${dia}/${mes}) caerá en domingo desde ${fechaActual} hasta 2100 en los siguientes años:\n\n` +
        anioEnDomingo.join(", "),
    );
  } else {
    alert("No se encontraron años en los que tu cumpleaños caiga en domingo.");
  }
}
