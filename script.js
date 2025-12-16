const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const timeInput = document.getElementById("timeInput");
const taskList = document.getElementById("taskList");

// 🔹 Cargar tareas guardadas o array vacío
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// 🔹 Guardar en localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    text,
    date: dateInput.value,
    time: timeInput.value,
    done: false,
  });

  taskInput.value = "";
  dateInput.value = "";
  timeInput.value = "";

  saveTasks();
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  let filtered = tasks;
  if (currentFilter === "done") filtered = tasks.filter((t) => t.done);
  if (currentFilter === "pending") filtered = tasks.filter((t) => !t.done);

  filtered.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    li.innerHTML = `
      <div>
        <strong>${task.text}</strong><br>
        <small>${task.date || "Sin fecha"} ${task.time || ""}</small>
      </div>
      <div class="task-actions">
        <button onclick="toggleTask(${index})">${
      task.done ? "Pendiente" : "Realizada"
    }</button>
        <button class="delete" onclick="deleteTask(${index})">✖</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleTask(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function setFilter(filter) {
  currentFilter = filter;
  renderTasks();
}

// 🔹 Render inicial al cargar la página
renderTasks();
