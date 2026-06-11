//Un grupo de amigos va a cenar. 
// El algoritmo debe pedir el costo total de la cena y la cantidad de personas. 
// Luego, debe mostrar cuánto dinero debe pagar cada uno en partes iguales.

let cantAmigos = -1
do {
  cantAmigos =Number(prompt('Ingrese la cantidad de asistentes a la cena'))
  console.log(cantAmigos)
} while (cantAmigos <= 0)


let costoCena = -1
do {
  costoCena =Number(prompt('Ingrese el costo total de la cena'))
  console.log(costoCena)
} while (costoCena < 0)

let pagoIndividual=costoCena/cantAmigos
console.log('Cada amigo debe pagar: $' + pagoIndividual)
