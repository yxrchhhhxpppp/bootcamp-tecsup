console.log('Hola JS.')

// TIPOS DE DATOS PRIMITIVOS (Number, String, Boolean, null, undefined, BigInt, Symbol)

// TIPOS DE DATOS NO PRIMITIVOS Arrays(Arreglos), Objects(Objetos), Function, etc

// ARRAYS

// Un arreglo puede contener elementos de cualquier tipo: Number, String, Boolean, null, undefined, BigInt, Symbol, Arrays, Objects, Function, Map, Set, etc

// DECLARACIÓN

const arregloVacio = []
const listaDeNumeros = [25, 36, 89, -99, 15.80]
const listaDeValores = [1, 2, 3, 'Victor', 'Villazón', 'Código', true, null, undefined, ['a', 'e', 'i', 'o', 'u']]

console.log(arregloVacio)
console.log(listaDeNumeros)
console.log(listaDeValores)

// Lectura de los elementos de un arreglo: Acceder por posición

// Cada elemento en un array tiene una posición(índice) que empieza en 0:

const frutas = ["manzana", "pera", "uva"]

console.log(frutas[0])  // manzana
console.log(frutas[2])  // uva
console.log(frutas[frutas.length - 1])  // uva: el último, sin importar el tamaño del arreglo
console.log(frutas.at(-1)) // uva: at acepta posiciones negativas
console.log(frutas.at(-2)) // pera
console.log(frutas[999])   // undefined
console.log(listaDeValores[9][2]) // i: arreglo dentro de otro arreglo

// Escritura en un arreglo
listaDeValores[3] = 'Elisbaan'
listaDeValores[7] = 2026
console.log(listaDeValores)

// Insertar nuevos elementos en un arreglo al final (push)

const listaDeNombres = ['Favio', 'Luis']

console.log(listaDeNombres)

listaDeNombres.push('Victor')
listaDeNombres.push('Rodrigo')

console.log(listaDeNombres)

// Remover elementos del final de un arreglo (pop)

listaDeNombres.pop()
listaDeNombres.pop()
listaDeNombres.pop()

console.log(listaDeNombres)

// Insertar un elemento en una posición determinada

listaDeNombres.splice(0, 0, 'CÓDIGO')
listaDeNombres.splice(1, 0, 'TECSUP')

console.log(listaDeNombres)

// Eliminar un elemento en un posición determinada

listaDeNombres.splice(1, 1)

console.log(listaDeNombres)

// Obtener el tamaño de nuestro arreglo

console.log(listaDeNombres.length) // 2
console.log(listaDeValores.length) // 10

// TODO: Otras funciones - slice (Investiguen)

// TODO: Ejercicios
// 1. Eliminar números repetidos: Dado un array de números, crea un nuevo array que contenga únicamente los números que aparecen una sola vez. No modifiques el array original.
const numerosPositivos = [5, 2, 8, 5, 3, 2, 9, 8, 1];
// Resultado esperado: [3, 9, 1]

// 2. Eliminar números negativos: Dado un array de números positivos, negativos y ceros, elimina todos los números negativos del mismo array utilizando splice().
const numerosNegativos = [10, -5, 8, -2, 0, 15, -9, 4, -1];
// Resultado esperado: [10, 8, 0, 15, 4]

// 3. Encontrar el segundo mayor: Dado un array de números desordenados, encuentra el segundo número más grande sin ordenar el array. Si hay números repetidos, considera únicamente valores distintos.
const numerosDesordenados = [12, 45, 7, 89, 23, 89, 34, 56];
// Resultado esprado: 56

// MÉTODOS DE ARREGLOS (INCLUDES, FILTER, MAP, SORT, FOREACH, REDUCE)

// Método INCLUDES, nos indica si el valor que se pasa como parámetro se encuentra en el arreglo y siempre devuelve un boolean(true o false)

const lenguajes = ['javascript', 'php', 'python', 'C', 'c++', 'java', 'python']

console.log(lenguajes.includes('java')) // true: java
console.log(lenguajes.includes('cobol')) // false: cobol

// Método FILTER, nos ayuda a ubicar un elemento dentro de un arreglo usando una condición y devuelve un nuevo arreglo con lo que encontró.

const resultado = lenguajes.filter(function(lenguaje) {
  // return lenguaje === 'java'
  // return lenguaje === 'python'
  return lenguaje.toLowerCase().includes('c')
})

console.log(resultado)

// Método MAP, evalua un arreglo, lo modifica y hay que pasarle una función. Nos devuelve un arreglo modificado. Siempre devuelve un nuevo arreglo.

console.log(lenguajes)

const nombreConTituloEspecial = lenguajes.map(function(lenguaje) {
  // Lógica para evaluar y modificar el arreglo
  // return lenguaje
  // return 'hola'
  return '*' + lenguaje + '*'
})

console.log(nombreConTituloEspecial)

// Método SORT, nos ayuda a ordenar un arreglo de elementos. Muta(cambia) el arreglo original. Usar toSorted() en lugar de sort como recomendación.

// const ordenandoLenguajes = lenguajes.sort() // Sort muta(cambia) el arreglo original
const ordenandoLenguajes = lenguajes.toSorted() // Sort muta(cambia) el arreglo original

console.log(ordenandoLenguajes)
console.log(lenguajes)

// ⚠ CUIDADO con sort y los números
const numeros = [10, 5, 80, 2, 30];

numeros.sort()

console.log(numeros) // [10, 2, 30, 5, 80] ????

numeros.sort(function(a, b) {
  // Si la resta es negativa a va antes que b
  // Si la resta es positiva b va antes que a
  // Si la resta da cero     mantiene su orden
  // return a - b // Ordenamiento ascendente
  return b - a // Ordenamiento descendente
})

console.log(numeros)

// Método FOREACH, nos ayuda a recorrer un arreglo sin tener ningpun retorno de datos

for (let index = 0; index < 10; index++) {
  console.log(index)  
}

const miArreglo = []

lenguajes.forEach(function(lenguaje) {
  console.log('#', lenguaje)
  miArreglo.push('El mejor: ' + lenguaje)
})

console.log(miArreglo)

// Método REDUCE, nos ayuda a acumular(sumar) los valores de un arreglo

const numeros2 = [3, 40, 102, 7, 50] // 202

// Con un FOR

let sumatoria = 0 // Acumulador

for (let i = 0; i < numeros.length; i++) {
  sumatoria = sumatoria + numeros2[i]
}

console.log(sumatoria)

// Con reduce

const sumatoriaConReduce = numeros2.reduce(function(acumulador, valorActual) {
  return acumulador + valorActual
}, 0)

console.log(sumatoriaConReduce) // 202

// OBJETOS, una forma de guardar información en pares de clave: valor

// Un objeto sirve para agrupar  datos relacionados en un solo lugar

const miObjetoVacio = {}

console.log(miObjetoVacio)

const persona = {
  nombre: 'Jorge',
  edad: 17,
  esProgramador: true,
  "mi color favorito": 'azúl',
  coloresFavoritos: ['blanco', 'rojo', 'negro'],
  suma(a, b) {
    return a + b
  }
}

// Leer campos de un objeto (notación de punto y la de corchete)

console.log(persona)
console.log(persona.nombre) // Jorge
console.log(persona.esProgramador) // true
console.log(persona.edad) // 17
console.log(persona.coloresFavoritos) // ['blanco', 'rojo', 'negro']
console.log(persona.coloresFavoritos[1]) // ['blanco', 'rojo', 'negro'] --- un solo elemento de todo el arreglo, va de 0, 1, 2
console.log(persona["mi color favorito"]) // azul
console.log(persona.estadoCivil) // Undefined --- No está definido

persona.edad = 130
console.log(persona)

// Eliminar las propiedades de un objeto

delete persona.esProgramador
persona.coloresFavoritos = undefined  // mucho mejor para menos consumo cuando hay más datos

console.log(persona)

// Insertar una nueva propiedad a un objeto

persona.platoFavorito = 'Arroz con mariscos'
persona['juegos favoritos'] = ['Fortnite', 'Good of War', 'Mortal Kombat']

console.log(persona)

console.log(persona.suma(5, 9)) // 14

// Encadenar funciones

// Podemos encadenar métodos de arreglos porque cada uno devuelve un arreglo (map, filter, reduce)
const alumnos = [
  { nombre: 'Ana', nota: 15 },
  { nombre: 'Luis', nota: 9 },
  { nombre: 'Carla', nota: 18 },
]

// Traer solo los nombres de los alumnos que tengan la nota mayor o igual a 14

const nombres = alumnos
.filter(function(alumno) {
  return alumno.nota >= 14
})
.map(function (alumno) {
  return alumno.nombre
})

console.log(nombres) // ['Ana', 'Carla']

// TODO: Devuelve una lista con los nombres de los alumnos con nota de 11 o más, en el mismo orden.


const alumnos2 = [
{ nombre: "Ana", nota: 15 },
{ nombre: "Luis", nota: 9 },
];

const apodos = alumnos2 
  .filter(function(alumno2){
    return alumno2.nota >= 11
  })
  .map(function(alumno2){
    return alumno2.nombre
  })

  console.log (apodos)
