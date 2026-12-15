// LocalStorage

// Es una forma de guardar datos en el navegador
// LocalStorage es para guardar solo cadenas de texto
// Límite: ~5MB

//Guardar datos
localStorage.setItem('nombre', 'Jorge')
localStorage.setItem('color', 'lightblue')

// Cómo obtener o recuperar los datos de LS
console.log(localStorage.getItem('nombre'))
console.log(localStorage.getItem('color'))
console.log(localStorage.getItem('comidaFavorita'))  //null porque no existe dato especificado

// Eliminar un dato
localStorage.removeItem('color')

// Limpiar todo
//localStorage.clear()

// Guardar objetos o arreglos

// Importante: tenemos que convertirlos a cadenas de textos si los guardamos

const user = { name: 'Jorge', age: 17}

// Guardar un objeto/array
localStorage.setItem('user', user) //[object Object] --- eso pasa porque no convertimos el segundo user manualmente, por eso salta el error
localStorage.setItem('user', JSON.stringify(user)) // ✅, convertir de objeto a cadena

// Obtener o recuperar un objeto/array
const user2 = localStorage.getItem('user')
// La propiedad parse convierte el objeto tipo cadena en objeto/arreglo
const user3 = JSON.parse(localStorage.getItem('user'))

console.log(typeof user2) // string
console.log(user3, user3.name, user3.age) // {name: 'Jorge', age: 17}  'Jorge' 17

