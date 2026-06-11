//Diseñar un algoritmo que permita al usuario ingresar 
// una cantidad de horas y muestre por pantalla 
// a cuántos minutos equivalen.

let datoHoras=0

do {
  datoHoras =Number(prompt('Ingrese la cantidad de horas que jugó el participante'))
  console.log(datoHoras)
} while (datoHoras < 0 );

let resultadoMinutos=datoHoras*60
console.log('El participante jugó:' + resultadoMinutos + ' minutos')



