const form = document.querySelector("#todo-form");
const input = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const counter = document.querySelector("#task-counter");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

function createTaskElement(task) {
  const listItem = document.createElement("li");
  listItem.className = "task-item";
  listItem.dataset.id = String(task.id);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = task.completed;
  checkbox.setAttribute("aria-label", `Mark ${task.text} as complete`);

  const text = document.createElement("span");
  text.className = "task-text";
  text.textContent = task.text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "delete-btn";
  deleteButton.textContent = "Delete";
  deleteButton.setAttribute("aria-label", `Delete ${task.text}`);

  listItem.append(checkbox, text, deleteButton);

  if (task.completed) {
    listItem.classList.add("completed");
  }

  return listItem;
}

function getVisibleTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function renderTasks() {
  taskList.textContent = "";

  const visibleTasks = getVisibleTasks();
  visibleTasks.forEach((task) => {
    const taskElement = createTaskElement(task);
    taskList.appendChild(taskElement);
  });

  updateCounter();
}

function updateCounter() {
  const remaining = tasks.filter((task) => !task.completed).length;
  const suffix = remaining === 1 ? "task" : "tasks";
  counter.textContent = `${remaining} ${suffix} remaining`;
}

function addTask(text) {
  tasks.push({
    id: Date.now() + Math.floor(Math.random() * 1000),
    text,
    completed: false,
  });

  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((task) => {
    if (task.id === id) {
      return { ...task, completed: !task.completed };
    }

    return task;
  });

  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    input.focus();
    return;
  }

  addTask(text);
  input.value = "";
  input.focus();
});

taskList.addEventListener("click", (event) => {
  const item = event.target.closest(".task-item");
  if (!item) {
    return;
  }

  const id = Number(item.dataset.id);
  if (Number.isNaN(id)) {
    return;
  }

  if (event.target.classList.contains("delete-btn")) {
    deleteTask(id);
  }
});

taskList.addEventListener("change", (event) => {
  const isCheckbox = event.target.matches('input[type="checkbox"]');
  if (!isCheckbox) {
    return;
  }

  const item = event.target.closest(".task-item");
  if (!item) {
    return;
  }

  const id = Number(item.dataset.id);
  if (!Number.isNaN(id)) {
    toggleTask(id);
  }
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      btn.classList.toggle("active", btn === button);
    });

    renderTasks();
  });
});

renderTasks();
