let addBtn = document.querySelector("#addBtn");
let taskInput = document.querySelector("#taskInput");
let taskList = document.querySelector("#taskList");

addBtn.addEventListener("click", function() {
  addTask();
});

function addTask() {
  let taskText = taskInput.value;

  if (taskText === "") {
    return;
  }

  let li = document.createElement("li");
  li.innerHTML = `
    <span>${taskText}</span>
    <button class="delete-btn">Delete</button>
  `;

  taskList.appendChild(li);

  taskInput.value = "";
}
taskInput.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});
taskList.addEventListener("click", function(event) {
  if (event.target.classList.contains("delete-btn")) {
    event.target.parentElement.remove();
  }
});