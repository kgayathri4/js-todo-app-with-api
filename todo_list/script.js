function fetchTodos() {
  return fetch("https://jsonplaceholder.typicode.com/todos")
    .then(res => res.json());
}

function saveTodosToLocalStorage(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function getTodosFromLocalStorage() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}

function deleteTodo(id) {
  const todos = getTodosFromLocalStorage().filter(todo => todo.id !== id);
  saveTodosToLocalStorage(todos);
  renderTodos();
}

function toggleTodoStatus(id) {
  const todos = getTodosFromLocalStorage().map(todo => {
    if (todo.id === id) todo.completed = !todo.completed;
    return todo;
  });
  saveTodosToLocalStorage(todos);
  renderTodos();
}


function renderTodos() {
  const todoList = document.getElementById("todo-list");
  const todos = getTodosFromLocalStorage();

  todoList.innerHTML = "";

  if (todos.length === 0) {
    todoList.innerHTML = `<p class="empty">No Todos Available</p>`;
    return;
  }

  todos.forEach(todo => {
    const div = document.createElement("div");
    div.className = `todo ${todo.completed ? "completed" : ""}`;

    div.innerHTML = `
      <span class="title">${todo.title}</span>
      <div class="buttons">
        <button class="toggle-btn">Toggle</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    div.querySelector(".delete-btn").addEventListener("click", () => deleteTodo(todo.id));
    div.querySelector(".toggle-btn").addEventListener("click", () => toggleTodoStatus(todo.id));

    todoList.appendChild(div);
  });
}


async function init() {
  let stored = getTodosFromLocalStorage();

  if (stored.length === 0) {
    const fetchedTodos = await fetchTodos();
    const first20 = fetchedTodos.slice(0, 20);
    saveTodosToLocalStorage(first20);
  }

  renderTodos();
}

init();
