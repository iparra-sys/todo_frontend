const addBtn = document.getElementById('add-btn');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Cargar tareas desde localStorage al iniciar
document.addEventListener('DOMContentLoaded', () => {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.forEach(task => addTaskToDOM(task.text, task.completed));
});

// Agregar tarea
addBtn.addEventListener('click', () => {
  const taskText = todoInput.value.trim();
  if(taskText !== '') {
    addTaskToDOM(taskText, false);
    saveTaskToLocalStorage(taskText, false);
    todoInput.value = '';
  }
});

// Permitir agregar con Enter
todoInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter') addBtn.click();
});

// Función para agregar tarea al DOM
function addTaskToDOM(taskText, completed) {
  const li = document.createElement('li');
  li.textContent = taskText;
  if(completed) li.classList.add('completed');

    const completeBtn = document.createElement('button');
    completeBtn.textContent = completed ? 'Desmarcar' : 'Completar';
    completeBtn.classList.add('complete-btn'); // clase para color verde
    completeBtn.addEventListener('click', () => {
        li.classList.toggle('completed');
        completeBtn.textContent = li.classList.contains('completed') ? 'Desmarcar' : 'Completar';
        updateLocalStorage();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.classList.add('delete-btn'); // clase para color rojo
    deleteBtn.addEventListener('click', () => {
        li.remove();
        updateLocalStorage();
    });


  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
  todoList.appendChild(li);
}

// Guardar nueva tarea en localStorage
function saveTaskToLocalStorage(text, completed) {
  const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
  tasks.push({ text, completed });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Actualizar localStorage cuando se marcan/desmarcan o eliminan tareas
function updateLocalStorage() {
  const tasks = [];
  todoList.querySelectorAll('li').forEach(li => {
    tasks.push({
      text: li.firstChild.textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

const filterAll = document.getElementById('filter-all');
const filterCompleted = document.getElementById('filter-completed');
const filterPending = document.getElementById('filter-pending');

filterAll.addEventListener('click', () => filterTasks('all'));
filterCompleted.addEventListener('click', () => filterTasks('completed'));
filterPending.addEventListener('click', () => filterTasks('pending'));

function filterTasks(type) {
  document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
  if(type === 'all') filterAll.classList.add('active');
  if(type === 'completed') filterCompleted.classList.add('active');
  if(type === 'pending') filterPending.classList.add('active');

  todoList.querySelectorAll('li').forEach(li => {
    switch(type) {
      case 'all':
        li.style.display = 'flex';
        break;
      case 'completed':
        li.style.display = li.classList.contains('completed') ? 'flex' : 'none';
        break;
      case 'pending':
        li.style.display = !li.classList.contains('completed') ? 'flex' : 'none';
        break;
    }
  });
}
