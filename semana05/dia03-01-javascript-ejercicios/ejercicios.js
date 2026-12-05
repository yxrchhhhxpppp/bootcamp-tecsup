console.log('ejercicios')

// Ejercicio 1: Contar vocales

function contarVocales(texto) {
    const vocales = "aeiouáéíóú"
    let contador = 0

    for(let i = 0; i < texto.length; i++) {
        const letra = texto[i].toLowerCase()  //para convertir todo texto a minúsculas
        
        if (vocales.includes(letra)) {
            contador = contador + 1
        }
    }

    return contador
}

// function contarVocales(texto) {
//   return [...texto.toLowerCase()].filter(c => 'aeiou'.includes(c)).length;
// }

console.log('Ejercicio 1: Contar vocales')
console.log(contarVocales('Hola Mundo')) //  → 4
console.log(contarVocales('AEIOU')) //  → 5
console.log(contarVocales('xyz')) // → 0
console.log(contarVocales('Programación')) //  → 5


// Ejercicio 2: Eliminar duplicados
// Descripción: Elimina elementos duplicados de un array manteniendo el orden.

function eliminarDuplicados(arr = []) {
  // return [...new Set(arr)]  //new crea un objeto a partir de la clase que es Set

  const resultado = []

  for (let i = 0; i < arr.length; i++) {
    if(!resultado.includes(arr[i])) {  // si no se encuentra arr[i] en resultado entonces lo agrado a resultado
        resultado.push(arr[i])
    }
  }

  return resultado
}

console.log('Ejercicio 2: Eliminar duplicados')
console.log(eliminarDuplicados([1,2,2,3])) // → [1,2,3]
console.log(eliminarDuplicados(['a', 'b', 'a'])) // → ['a','b']
console.log(eliminarDuplicados([])) // → []
console.log(eliminarDuplicados([true, false, true])) // → [true, false]

// Ejercicio 3: Invertir texto
// Descripción: Invierte una cadena de texto.

function invertirTexto(texto = '') {
  return texto;
}

console.log('Ejercicio 3: Invertir texto')
console.log(invertirTexto('hola')) // → 'aloh'
console.log(invertirTexto('123')) // → '321'
console.log(invertirTexto('')) // → ''
