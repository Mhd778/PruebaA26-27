/* eslint-disable no-unused-vars */
//PEDIR DATOS AL USUARIO
let opcion = Number(
  prompt(
    "Seleccione una Opcion(1-4) \n\n" +
      "1. Potencia \n" +
      "2. Raiz Cuadrada\n" +
      "3. Redondeo\n" +
      "4. Trigonometria\n\n",
  ),
);

//Comprobar los datos
switch (opcion) {
  case 1: {
    const base = Number(prompt("Introduce la base: "));
    const exponente = Number(prompt("Introduce el exponente"));

    let resultado = Math.pow(base, exponente);
    alert("El resultado de la potencia es: " + resultado);
    break;
  }
  case 2: {
    const numero = Number(prompt("Introduce un valor: "));
    if (numero < 0) {
      alert("NO admite numero negativo. porfavor vuelve a intentarlo");
    } else {
      let resultado = Math.sqrt(numero);
      alert("La raiz cuadrada de " + numero + " es: " + resultado);
    }
    break;
  }
  case 3:
    {
      let decimal = Number(prompt("Introduce un valor: "));

      let redondeoAlta = Math.ceil(decimal).toFixed(2);
      let redondeoBaja = Math.floor(decimal).toFixed(2);
      let redondeoNomal = Math.round(decimal).toFixed(2);

      alert(
        "Redondeo a la Alza: " +
          redondeoAlta +
          "\nRedondeo a la baja: " +
          redondeoBaja +
          "\nRedondeo Normal: " +
          redondeoNomal,
      );
    }
    break;

  case 4: {
    let angulo = Number(prompt("Introduce un angulo: "));

    //comprobamos que este dnetro de los valores validos
    if (angulo > 0 && angulo < 360) {
      //convertir los grados en radianes
      const radianes = (angulo * Math.PI) / 180;

      const seno = Math.sin(radianes);
      const coseno = Math.cos(radianes);

      const tangente =
        Math.abs(coseno) < 1e-10 ? "No definida" : Math.tan(radianes);

      alert(
        "Angulo: " +
          angulo +
          " Grados" +
          "\nSeno: " +
          seno.toFixed(4) +
          "\nCoseno: " +
          coseno.toFixed(4) +
          "\nTnagente: " +
          (typeof tangente === "number" ? tangente.toFixed(4) : tangente),
      );
    }
    break;
  }
  //Opcion Incorrecta
  default:
    alert("Opcion Incorrecta. Selecciona un numero del 1 al 4.");
}
