/* eslint-disable no-useless-assignment */
/* eslint-disable no-unused-vars */

//1. Obtener la fecha de hoy
let fechaHoy = new Date();

//2. Crear fecha de fin de curso

let fechaFinCurso = new Date(fechaHoy.getFullYear(), 5, 22);

//3. validar la fecha
if (fechaHoy > fechaFinCurso) {
  fechaFinCurso = new Date(fechaHoy.getFullYear(), +1, 5, 22);
}

//4. calcular la diferencia
let diferencia = fechaHoy - fechaFinCurso;

//5. pasar de milisegundos a dias

let diasRestantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24));

//6.  Mostramos el resultado

console.log("Quedan " + diasRestantes + " dias para el fin de curso ");
alert(`Quedan ${diasRestantes} para el dia de fin de curso.`);
console.log("la fecha de hoy es: " + fechaHoy);
alert(`fecha de hoy es: ${fechaHoy}`);
