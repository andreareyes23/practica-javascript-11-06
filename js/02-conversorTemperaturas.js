//Crear un programa que reciba una temperatura dada en grados Celsius (°C) 
//y la transforme a grados Fahrenheit (°F) usando la fórmula: F = C X 1.8 + 32.

const datoEntrada =Number(prompt('Ingrese la temperatura registrada en grados Celsius'))
console.log(datoEntrada)

let resultadoConversión=(datoEntrada*1.8)+32
console.log('Los ' + datoEntrada + '°C equivalen a ' + resultadoConversión + '°F' )

