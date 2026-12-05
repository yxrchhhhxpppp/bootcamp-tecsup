console.log('Hola javascript desde main.js')

// COMENTARIO DE UNA LÍNEA

/* COMENTARIOS
DE
MULTIPLES
LÍNEAS */

// ALGORITMO

// ¿Cómo llegar a mi casa?
// 1. Tomar el bus
// 2. Pagar mi pasaje
// 3. Elijo mi siento
// 4. Espero llegar a mi dirección
// 5. Me bajo de bus
// 6. Me dirijo a mi casa

// TODO: Cúales son los pasos para prepara un ceviche

// Variables

// Sirven para guardan valores (numeros, nombres, estado civl, fechas, etc)

// Crear variables con "let" y "const"

// CONST - un valor fijo

const nombre = "Victor"
const apellido = "Villazón" // No se pueden modificar durante el programa
const edad = 20 // Si es modificable durante el programa

// edad = 25 // ❌ Uncaught TypeError: Assignment to constant variable.
// const hola //  ❌ declarations must be initialized.

// LET - un valor que puede cambiar

let puntos = 0
console.log(puntos)

puntos = 10
console.log(puntos)

puntos = puntos + 5
console.log(puntos)

// REGLA: Siempre usen const al principio y después si necesitan cambiar el valor, cámbienlo por let.

// Variables sin valores

let contenido
console.log(contenido) // undefined

// Cómo nombrarlas: buenos nombres

// Reglas:
// 1. Siempre empiezan con letras, _ o $
const precio = 22.90
const _subtotal = 199.90
const $subtotal = 199.90
// 2. No deben contener espacio ni guiones
// const precio total = 222 // ❌
// const precio-total = 222 // ❌
// 3. No debemos usar palabras resevadas
// const let = 999 // ❌
// const const = 999 // ❌
// const class = 999 // ❌
// const void = '0aa'
// 4. Sí distingue mayúsculas y minúsculas
const miEdad = 90
const MiEdad = 40

// TIP: Por convención, los nombres de variables se escriben en camelCase (la primera palabra va en minúscula y las demás empeizan con máyuscula) Ejemplo: precioConDescuento o nombreCompleto

// CONSEJO: Eviten poner nombres muy cortos que no expliquen para que sirve la variable
const x = 3.1415  // PI
const p = 34.78   // precioUnitario

// TODO: Crea las variables que faltan y muestra el resultado.
// 1. Una constante con el nombre de un producto.
// 2. Una constante con su precio.
// 3. Una variable "stock" con 10 unidades.
// 4. Se venden 3: resta 3 al stock y muéstralo.
const producto = "Polo";

// TIPOS DE DATOS

// Tipos de datos primitvos básicos

// 1. Number (números)
// Ejemplo: 123, 34.59, -67

console.log(20)
console.log(typeof 20) // number
console.log(123)
console.log(typeof 123) // number
console.log(34.59)
console.log(typeof 34.59) // number
console.log(-67)
console.log(typeof -67) // number
console.log(Number.MAX_SAFE_INTEGER)
console.log(Number.MIN_SAFE_INTEGER)

// 2. String (texto)
console.log("Victor")
console.log(typeof "Victor") // string
console.log('Victor')
console.log(typeof 'Victor') // string

// 3. Boolean (verdadero (true) o falso (false))
console.log(true)
console.log(typeof true) // boolean
console.log(false)
console.log(typeof false) // boolean

// 4. undefined, no tiene valor aún y lo define el motor de js
let z // Estoy declarando una variable
console.log(z) // undefined

// 5. null, intencionalmente está vacío
let miVariable = null
console.log(miVariable)

// 6. bigint, son números enteros de gran tamaño
const numeroGrande = 12345678901234567890n
console.log(numeroGrande)

// 7. symbol, identificadore únicos
const id = Symbol("id")
const otroId = Symbol("id")

console.log(id === otroId) // false

// Cambiar el tipo de un dato

const cantidad = "3" // Puede llegar desde un formulario
const precioUnitario = 20

console.log(cantidad * precioUnitario) // 60  ???
console.log(cantidad + precioUnitario) // 320 ???
console.log(Number(cantidad) + Number(precioUnitario)) // 23
console.log(Number(333))
console.log(typeof Number(333))
console.log(Number(42.5))
console.log(Number(-42.5))
console.log(Number("42 soles")) // NaN - Not a Number

// Operadores matemáticos

console.log(1 + 3)
console.log(6 - 5)
console.log(2 * 8)
console.log(2 / 8)
console.log(10 / 2)
console.log(7 % 2) // Residuo
console.log(3 ** 2) // Exponente
console.log(2 ** 4) // Exponente
console.log(Math.pow(3, 2)) // Exponente

// TODO: Ejercicio: Dadas dos variables, a con valor 10 y b con valor 3. Realiza una operación que permita obtener el residuo de la división entre a y b. Luego muestra el resultado en consola.

// Comparar: === y no ==

// Para saber si dos valores son iguales, y siempre devuelve un boolean(false o true)

// === (igualdad estricta): compara el valor y el tipo de dato
// ==  (igualdad débil): convierte los tipos antes de comparar

console.log(5 === 5)   // true
console.log(5 === "5") // false

console.log(5 == 5)   // true ??
console.log(5 == "5") // true ??

const cadena = "Jose"
console.log(cadena === "Jose") // true

// TODO: Ejercicio: Las dos notas llegaron como texto de un formulario.
const nota1 = "14";
const nota2 = "17";

// 1. Muestra el promedio correcto (debe dar 15.5).
// 2. Muestra si nota1 es igual al número 14 usando ===.
console.log((nota1 + nota2) / 2); // Este cálculo está mal: arréglalo

// TODO: Ejercicio: Definir las variables para hallar el área de un triángulo. Base = 10, Altura = 5. Imprimir el resultado en la consola.

// Concatenación (unir textos)

let nombre2 = "Victor"
let edad2 = 40

console.log("Hola" + nombre2) // HolaVictor
console.log("Hola " + nombre2) // Hola Victor
console.log("Hola " + nombre2 + ", tienes " + edad2 + " años.") // Hola Victor, tienes 40 años.
// Mejor forma de concatenar (template strings) - backtick (altGr + })
console.log(`Hola ${nombre2}, tienes ${edad2} años.`)

// Condiciones (if)

let numero = 4

if (true) {
  console.log('se cumple la condición')
}

if (numero % 2 === 0) { // Si es verdadera la condición se ejecuta el bloque entre las llaves
  console.log('Es par')
}

let nota = 11

if (nota >= 13) {
  console.log('Aprobado')
} else {
  console.log('Desaprobado')
}

let hero = 'Spiderman'

if (hero === 'Batman') {
  console.log('Hola soy Bruce')
} else if (hero === 'Spiderman') {
  console.log('Hola soy Peter')
} else if (hero === 'Ironman') {
  console.log('Hola soy Tony')
} else {
  console.log('No soy un heroe 🤪')
}

// TODO: Investiguen la estructura switch (mdn)

// ESTRUCTURAS REPETITIVAS (for, while, do while)

// for (Sirve para repetir una o varias instrucciones)

// Ejercicio: imprimir en consola los números del 0 al 9

// console.log(0)
// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// console.log(6)
// console.log(7)
// console.log(8)
// console.log(9)

console.log('FOR')

for (let i = 0; i < 10; i++) { // i++ <> i = i + 1
  console.log(i)
}

// while

console.log('WHILE')

let j = 0

while (j < 10) {
  console.log(j)

  j++
}

// do while

// TODO: investiguen la diferencia con while

// EJERCICIOS

// 1. Dado un número, mostrar "par y mayor a 10", "par y menor o igual a 10", "Impar"

// 2. Dado un número entero, escribe un programa que:
// - Muestre "fizzbuzz" si el número es divisible entre 3 y 5.
// - Muestre "fizz" si el número es divisible solo entre 3.
// - Muestre "buzz" si el número es divisible solo entre 5.
// - En cualquier otro caso, debe mostrar el mismo número.

// 10. Funciones
console.log('FUNCIONES ------------')
// Una función es un bloque de código reutilizable que hace una tarea.

// ENTRADA -> [LÓGICA] -> SALIDA CON EL RESULTADO

function saludar() {
  // LÓGICA DE LA FUNCIÓN
  console.log('¡Hola a las funciones!')
}

console.log('hola')

saludar() // Ejecutar la función
saludar() // Ejecutar la función
saludar() // Ejecutar la función

// Funciones con parámetros

function saludarConNombre(nombre) {
  console.log('Hola ' + nombre)
}

saludarConNombre('Victor')
saludarConNombre()

// Funciones que retornan valores

function sumar(a, b) {
  // return a + b // Devuelve solo el resulta de lo que se opere
  const suma = a + b

  return suma
}

console.log(sumar(2, 3)) // 5

function esPar(numero) {
  return numero % 2 === 0
}

console.log(esPar(4)) // true
console.log(esPar(7)) // false

// TODO: Ejercicios

// 1. Crear una función que reciba un número y devuelva el doble de ese número por consola

function doble(numero) {
  return numero * 2
}

console.log(doble(8))
console.log(doble(389))

// 2. Crear una función que reciba dos números y devuelva el mayor por consola

function encontrarElMayor(numero1, numero2) {
  if (numero1 > numero2) {
    return numero1
  } else if (numero2 > numero1) {
    return numero2
  } else {
    return "Los números son iguales"
  }
}

console.log(encontrarElMayor(10, 20)) // 20
console.log(encontrarElMayor(78, 8))  // 78
console.log(encontrarElMayor(66, 66)) // Los números son iguales

// 3. Reutilizar el ejercicio de fizzBuzz usando funciones de tal forma que puedan llamarlo de la siguiente manera. Ej. fizzBuzz(15) -> fizzbuzz

// Métodos de cadenas de texto

// Propiedad .length

console.log("Hola".length) // 4

// Acceder a caracteres, cada letra tiene una posición (empieza con 0)

let miNombre = 'Victor'

console.log(miNombre)
console.log(miNombre[0])
console.log(miNombre[1])
console.log(miNombre[2])

// Métodos importantes de las cadenas de texto

console.log(miNombre.toLowerCase())
console.log(miNombre.toUpperCase())
console.log(miNombre.includes('to')) // true
console.log(miNombre.includes('hola')) // false

// TODO: EJERCICIOS

// 1. Dado un string, crear una función llamada evaluarTexto que devuelva: "Largo" si tiene más de 10 caracteres y "Corto" si tiene 10 o menos.

function evaluarTexto(texto) {
  if (texto.length > 10) {
    return "Largo"
  } else {
    return "Corto"
  }
}

console.log(evaluarTexto("Hola mundo")) // Corto
console.log(evaluarTexto("Jvascript me gusta mucho")) // Largo

// 2. Dado un string, crear una función llamada invertirTexto que devuelve el texto invertido. Ej. hola -> aloh

function invertirTextoV1(texto) {
  return texto.split("").reverse().join("")
}

function invertirTextoV2(texto) {
  let textoInvertido = ""

  for (let i = texto.length - 1; i >= 0; i--) {
    textoInvertido = textoInvertido + texto[i]
  }

  return textoInvertido
}

console.log(invertirTextoV2('hola')) // aloh
console.log(invertirTextoV2('rodrigo')) // ogirdor