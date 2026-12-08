console.log('Hola JS')

// Historia

// ES20215 -> ES6 (ES: ECMAScript) . Vamos a encontrar let/const, arrow functions, clases, módulos, template strings, ...
// JS -> es el lenguaje que la implementan los navegadores
// 2015 -> ES2015 (ES6) Es una especificación
// 2016 -> ES2016, ES2017 (includes, async/await, ?., ??)

// DESTRUCTURING DE ARREGLOS Y OBJETOS

// Un forma de extraer las propiedades(elementos) de un objeto o de un arreglo en nuevas variables

const miObjeto = {
  nombre: 'Jorge',
  apellido: 'Nuñez',
  colorFavorito: 'azul marino',
  edad: 17,
}


// Sin destructuring

const nombre = miObjeto.nombre
const apellido = miObjeto.apellido
const edad = miObjeto.edad

console.log(nombre, apellido, edad)

// Con destructuring

const { colorFavorito  } = miObjeto   // De forma resumida y más clara

console.log(colorFavorito)

// Alias en destructuring de objetos

const { edad: miEdad } = miObjeto  //Alias para renombrar el mismo elemento y salga a la vez

console.log(miEdad)

// DESTRUCTURING EN ARRAYS

const amigos = ['mariano', 'antony', 'adriano', 'jorge', 'gabriel', 'alex']

// Sin destructuring

const amigoAntony = amigos[1]
const amigoJorge = amigos[3]
const amigoAlex = amigos[5]

console.log(amigoAntony, amigoJorge, amigoAlex)

// Con destructuring

const [amigo1, amigo2, amigo3, , , amigo6] = amigos

console.log(amigo1, amigo2, amigo3, amigo6)

// DESTRUCTURING + SPREAD OPERATOR (...)

// Extrae las propiedades de un objeto/arreglo para reutilizar en otros objetos/arreglos

const producto = {
  nombre: 'Pc',
  precio: 9850,
  categoria: 'tech',
}

const cliente = {
  nombre: 'Jorge',
  isVip: true
}

// ¿Cómo juntamos las propiedades producto y cliente en un solo objeto?

console.log(producto + cliente) // ❌💔😵 [object Object][object Object]

const nuevoObjeto1 = { producto: producto, cliente: cliente}

console.log(nuevoObjeto1)

const nuevoObjeto2 = { ...producto, ...cliente }

console.log(nuevoObjeto2) // El nombre del producto fue sobreescrito ¡CUDIDADO!

// SPREAD OPERATOR EVITANDO "COLISIONES DE PROPIEDADES"

const nuevoObjetoSinColisiones = {
  producto: producto,
  cliente: cliente
}

console.log(nuevoObjetoSinColisiones)
console.log(nuevoObjetoSinColisiones.producto.precio)
console.log(nuevoObjetoSinColisiones.cliente.isVip)

// OTROS MÉTODOS DE OBJETOS

console.log(Object.keys(producto)) // Obtenemos solo las claves(keys) del objeto y son devueltas en un arreglo
console.log(Object.values(producto)) // Obtenemos solo las valores(Values) del objeto y son devueltas en un arreglo
console.log(Object.entries(producto)) // Convertimos un objeto en un arreglo y lo que devuelve es un arreglo de arreglos

// Arrow functions, let, const, template strings, destructuring, clases, módulos, promesas

// ARROW FUNTION: () => {}

// Es una forma corta de escribir una función

// FOrma larga

function nombreDeLaFuncion(parametro1, parametro2) {
  return 'Hola a todos!'
}

console.log(nombreDeLaFuncion())

// Forma corta con Arrow functions

const nombreDeLafuncion2 = () => console.log('Hola a todos nuevamente')

console.log(nombreDeLafuncion2())

// Funciones con parámetros en multiples líneas

const saludoEnMayusculasArrowFn = (nombre) => {
  const nombreEnMayusculas = nombre.toUpperCase()

  return 'Hola ' + nombreEnMayusculas
}

console.log(saludoEnMayusculasArrowFn('victor'))

// Funciones con parámetros en una línea con retorno implícito

const sumaArrowFn = (numero1, numero2) => numero1 + numero2

console.log(sumaArrowFn(2, 5))

// FUncions con valores por defecto

const otroSaludoEnMayusculasArrowFn = (nombre = 'Anónimo') => {
  const nombreEnMayusculas = nombre.toUpperCase()

  return 'Hola ' + nombreEnMayusculas + '!!'
}

console.log(otroSaludoEnMayusculasArrowFn('Jorge'))
console.log(otroSaludoEnMayusculasArrowFn())

// Template strings (template literals)
// Otra forma de crear cadenas de texto
// backticks (`) <- alt gr + }

const unNombre = 'Victor'
const unaEdad = 40

console.log('Hola, me llamo ' + unNombre + ' y tengo ' + unaEdad + ' años.')

const mensaje = `Hola, me llamo ${unNombre}
y tengo ${unaEdad} años.
Y la suma de 49 + 96 es ${49 + 96}`

console.log(mensaje)

// Otro ejemplo 

const listaDeNumeros2 = [25, 8, 288, 65, 76, 189, 66]

console.log(Math.max(25, 8, 288, 65, 76, 189, 66))
console.log(Math.max(listaDeNumeros2)) // NaN

console.log(Math.max(...listaDeNumeros2)) // 288
console.log(Math.min(...listaDeNumeros2)) // 8

// Otro ejemplo mío 

const listaDeNumeros3 = [75, 1, 22388, 312365, 213176, 14389, 1266]

console.log(Math.max(...listaDeNumeros3))  //312365
console.log(Math.min(...listaDeNumeros3))  // 1 