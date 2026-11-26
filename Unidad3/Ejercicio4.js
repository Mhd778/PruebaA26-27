/* eslint-disable no-unused-vars */

//Pedir los valor Radio

let radio = Number(prompt("Introduce el radio: "));

let pi = Math.PI;

let diametro = radio * 2;
let perimetro = 2 * pi * radio;
let areaCircu = pi * Math.pow(radio, 2);
let areaSfera = 4 * pi * Math.pow(radio, 2);
let volumen = (4 / 3) * pi * Math.pow(radio, 3);
if (radio > 0) {
  alert(
    "Resultado Geometricos \n\n" +
      "Radio: " +
      radio +
      " cm\n" +
      "Diametro: " +
      diametro.toFixed(2) +
      " cm\n" +
      "Perimetro: " +
      perimetro.toFixed(2) +
      " cm\n" +
      "Area del circulo: " +
      areaCircu.toFixed(2) +
      " cm²\n" +
      "Area de la Esfera: " +
      areaSfera.toFixed(2) +
      " cm²\n" +
      "Volumen de la esfera: " +
      volumen.toFixed(2) +
      " cm²",
  );
} else {
  alert("Error: introduce un radio válido (número igual o superior a 0).");
}
