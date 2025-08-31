// Load tasks from localStorage on page load
window.onload = function () {
  loadTasks();
};

document.getElementById("addBtn").addEventListener("click", addTask);

function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  createTaskElement(taskText);
  saveTask(taskText);

  input.value = "";
}

// Create task element
function createTaskElement(taskText, done = false) {
  let li = document.createElement("li");
  li.textContent = taskText;

  if (done) li.classList.add("done");

  // Mark as done
  li.addEventListener("click", () => {
    li.classList.toggle("done");
    updateLocalStorage();
  });

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "❌";
  deleteBtn.onclick = (e) => {
    e.stopPropagation(); // prevent toggle
    li.remove();
    updateLocalStorage();
  };

  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);
}

// Save task to localStorage
function saveTask(taskText) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push({ text: taskText, done: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load tasks from localStorage
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => createTaskElement(task.text, task.done));
}

// Update localStorage when tasks change
function updateLocalStorage() {
  let tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.childNodes[0].textContent,
      done: li.classList.contains("done")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}