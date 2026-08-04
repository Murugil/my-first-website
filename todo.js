let addBtn = document.querySelector("#addBtn");
let taskInput = document.querySelector("#taskInput");
let taskList = document.querySelector("#taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

addBtn.addEventListener("click", function() {
  addTask();
});

taskInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});

function addTask() {
  let taskText = taskInput.value;

  if (taskText === "") {
    return;
  }

  tasks.push(taskText);
  saveTasks();
  renderTasks();

  taskInput.value = "";
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  for (let i = 0; i < tasks.length; i++) {
    let li = document.createElement("li");
    li.innerHTML = `
      <span>${tasks[i]}</span>
      <button class="delete-btn" data-index="${i}">Delete</button>
    `;
    taskList.appendChild(li);
  }
}

taskList.addEventListener("click", function(event) {
  if (event.target.classList.contains("delete-btn")) {
    let index = event.target.getAttribute("data-index");
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
});

renderTasks();