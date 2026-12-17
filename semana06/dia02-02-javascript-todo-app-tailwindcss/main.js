// const taskInput1 = document.getElementById('task-input')
const taskInput = document.querySelector('.task__input')
const taskAdd = document.querySelector('.task__add')
const taskList = document.querySelector('.task__list')

// EVENTOS
// ELEMENTO.addEventListender(NOMBRE_EVENT, CALLBACK)

taskAdd.addEventListener('click', function(event) {
  // Se ejecutará cuando hagamos click en el botón 'Añadir tarea'
  console.log('Click!!!', taskInput.value)

  // 01 - Añadir un elemento li al elemento de la clase task__list

  const li = document.createElement('li')

  // TODO: 02 - Añadir un checkbox al li
  const checkbox = document.createElement('input')
  // checkbox.type = 'checkbox'
  checkbox.setAttribute('type', 'checkbox')
  li.appendChild(checkbox) // Añadiendo el checkbox dentro del li

  // TODO: 03 - Añadir el elemento span al elemento li con el texto de la caja taskInput
  const span = document.createElement('span')
  span.textContent = taskInput.value
  li.appendChild(span)

  // TODO: 04 - Añadir el elmento button al elemento li
  const button = document.createElement('button')
  button.textContent = 'Borrar'
  button.classList = 'border border-red-700 font-medium text-sm px-2 py-1 text-red-500 rounded-lg hover:text-white hover:bg-red-700 duration-300 cursor-pointer'
  li.appendChild(button)

  // li.textContent = taskInput.value
  taskList.appendChild(li)

  taskInput.value = ''


  // MANEJO DEL DOM: Formar de crear elementos dinámicamente con el DOM de Javascript
  // const button = document.createElement('button')
  // console.log({ button })
  // button.textContent = 'Hola soy un botón'
  // document.body.appendChild(button)
})

// TODO: 05 - Permitir que el boton borrar remueva una tarea de la lista

taskList.addEventListener('click', function(event) {
  console.log('Hice click en cualquier parte de la lista del ul')

  console.log({ event })
  
  const target = event.target // ELemento presionado
  
  if (target.tagName === 'BUTTON') {
    console.log('Eliminando tarea...')
    target.parentElement.remove() // parentElement representa en este caso al li
  }

  // TODO: 06 - Permitir que el checkbox complete la tarea tachando el texto
  if (target.tagName === 'INPUT' && target.type === 'checkbox') {
    // target.parentElement.style = 'color: red;'
    target.classList.toggle('checked')
  }
})

// console.log(taskInput)
// console.log(taskAdd)
// console.log(taskList)