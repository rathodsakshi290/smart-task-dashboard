const addBtn = document.getElementById("addBtn");

const taskInput = document.getElementById("taskInput");

const taskTime = document.getElementById("taskTime");

const taskContainer = document.getElementById("taskContainer");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function checkReminders() {

  const now = new Date().getTime();

  tasks.forEach((task) => {

    if (
      !task.completed &&
      !task.notified &&
      new Date(task.time).getTime() <= now
    ) {

      new Notification(task.text, {
        body: "Reminder Task Pending!"
      });

      task.notified = true;

      saveTasks();
    }
  });
}

setInterval(checkReminders, 1000);

function renderTasks() {

  taskContainer.innerHTML = "";

  tasks.forEach((task, index) => {

    const taskDiv = document.createElement("div");

    taskDiv.classList.add("task");

    if (task.completed) {

      taskDiv.classList.add("completed");
    }

    taskDiv.innerHTML = `

      <div class="left">

        <input type="checkbox" ${task.completed ? "checked" : ""}>

        <div class="task-content">

          <span>${task.text}</span>

          <p>
            ${new Date(task.time).toLocaleString()}
          </p>

        </div>

      </div>

      <button class="deleteBtn">
        Delete
      </button>
    `;

    const checkbox = taskDiv.querySelector("input");

    checkbox.addEventListener("change", () => {

      tasks[index].completed = checkbox.checked;

      saveTasks();

      renderTasks();

      if (checkbox.checked) {

        setTimeout(() => {

          tasks.splice(index, 1);

          saveTasks();

          renderTasks();

        }, 1000);
      }
    });

    const deleteBtn = taskDiv.querySelector(".deleteBtn");

    deleteBtn.addEventListener("click", () => {

      tasks.splice(index, 1);

      saveTasks();

      renderTasks();
    });

    taskContainer.appendChild(taskDiv);
  });
}

addBtn.addEventListener("click", () => {

  const text = taskInput.value.trim();

  const time = taskTime.value;

  if (text === "" || time === "") return;

  tasks.push({
    text,
    time,
    completed: false,
    notified: false
  });

  saveTasks();

  renderTasks();

  taskInput.value = "";

  taskTime.value = "";
});

renderTasks();