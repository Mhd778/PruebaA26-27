/* eslint-disable no-unused-vars */
//Pedimos al usuario un valor

let numero = Number(prompt("Introduce un valor: "));

if (Number.isInteger(numero)) {
  let exponencial = numero.toExponential();
  let decimal = numero.toFixed(4);
  let binario = numero.toString(2);
  let octal = numero.toString(8);
  let hexa = numero.toString(16);

  //Mostraos los rsultados

  alert(
    "el valor: " +
      numero +
      "\n Valor Exponencial: " +
      exponencial +
      "\nNumero Decimal: " +
      decimal +
      "\nNumero Binario: " +
      binario +
      "\nNumero Octal: " +
      octal +
      "\nNumero Hexadecimal: " +
      hexa,
  );
} else {
  alert("el valor introducido no es valido.");
}
