
// Get HTML elements
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelector(".filters");

// Load saved tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {

  taskList.innerHTML = "";

  const filteredTasks = tasks.filter(task => {

    if (currentFilter === "active") {
      return !task.completed;
    }

    if (currentFilter === "completed") {
      return task.completed;
    }

    return true;
  });

  filteredTasks.forEach(task => {

    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
      li.classList.add("completed");
    }

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Complete " + task.text);
    checkbox.dataset.id = task.id;
    checkbox.dataset.action = "toggle";

    // Task text
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.dataset.id = task.id;
    deleteButton.dataset.action = "delete";

    // Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.dataset.id = task.id;
    editButton.dataset.action = "edit";

    li.append(checkbox, span, editButton, deleteButton);

    taskList.appendChild(li);
  });

  // Count active tasks
  const remaining = tasks.filter(task => !task.completed).length;

  taskCount.textContent = `${remaining} tasks remaining`;
}

// CREATE task
taskForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const text = taskInput.value.trim();

  if (text === "") {
    return;
  }

  const newTask = {
    id: Date.now().toString() + Math.random().toString(36).slice(2),
    text: text,
    completed: false
  };

  tasks.push(newTask);

  saveTasks();
  displayTasks();

  taskInput.value = "";
});

// UPDATE, DELETE and EDIT using event delegation
taskList.addEventListener("click", function (event) {

  const button = event.target.closest("button[data-action]");

  if (!button) return;

  const id = button.dataset.id;
  const action = button.dataset.action;

  if (action === "delete") {

    // DELETE task
    tasks = tasks.filter(task => task.id !== id);

  } else if (action === "edit") {

    // EDIT task
    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const updatedText = prompt("Edit your task:", task.text);

    if (updatedText === null) return;

    if (updatedText.trim() === "") {
      alert("Task cannot be empty.");
      return;
    }

    task.text = updatedText.trim();
  }

  saveTasks();
  displayTasks();
});

// UPDATE completion status using event delegation
taskList.addEventListener("change", function (event) {

  const checkbox = event.target.closest(
    'input[data-action="toggle"]'
  );

  if (!checkbox) return;

  const task = tasks.find(task => task.id === checkbox.dataset.id);

  if (!task) return;

  task.completed = checkbox.checked;

  saveTasks();
  displayTasks();
});

// Filter tasks
filterButtons.addEventListener("click", function (event) {

  const button = event.target.closest("button[data-filter]");

  if (!button) return;

  currentFilter = button.dataset.filter;

  displayTasks();
});

// Initial display
displayTasks();