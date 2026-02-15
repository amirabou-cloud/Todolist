(() => {
  const API_URL = "http://localhost:3000/todos";

  async function loadTodos() {
    const response = await fetch(API_URL);
    const todos = await response.json();

    const list = document.getElementById("todoList");
    list.innerHTML = "";

    todos.forEach((todo) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <span>${todo.text}</span>
        <button class="delete-btn" data-id="${todo.id}">Delete</button>
      `;
      list.appendChild(li);
    });
  }

  async function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();
    if (!text) return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    input.value = "";
    await loadTodos();
  }

  async function deleteTodo(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    await loadTodos();
  }

  document.addEventListener("DOMContentLoaded", function () {
    const addBtn = document.getElementById("addBtn");
    const loadBtn = document.getElementById("loadBtn");
    const todoList = document.getElementById("todoList");

    if (addBtn) addBtn.addEventListener("click", addTodo);
    if (loadBtn) loadBtn.addEventListener("click", loadTodos);

    // Event delegation for delete buttons
    if (todoList) {
      todoList.addEventListener("click", function (e) {
        const btn = e.target.closest(".delete-btn");
        if (!btn) return;
        const id = btn.dataset.id;
        if (id) deleteTodo(id);
      });
    }
    todoList.addEventListener(
      "click",
      function (e) {
        if (e.target.tagName === "LI") {
          e.target.classList.toggle("checked");
        } else if (e.target.tagName === "SPAN") {
          e.target.parentElement.remove();
        }
      },
      false,
    );

    // Initial load
    loadTodos();
  });
})();
