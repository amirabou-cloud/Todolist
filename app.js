(() => {
  const API_URL = "http://localhost:3000/todos";

  async function loadTodos() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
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
    } catch (error) {
      console.error("Error loading todos:", error);
    }
  }

  async function addTodo() {
    const input = document.getElementById("todoInput");
    const text = input.value.trim();
    if (!text) return;

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      input.value = "";
      await loadTodos();
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  }

  async function deleteTodo(id) {
    try {
      const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      await loadTodos();
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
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
        if (e.target.tagName === "LI") {
          e.target.classList.toggle("checked");
        } else {
          const btn = e.target.closest(".delete-btn");
          if (!btn) return;
          const id = btn.dataset.id;
          if (id) deleteTodo(id);
        }
      });
    }

    // Initial load
    loadTodos();
  });
})();
