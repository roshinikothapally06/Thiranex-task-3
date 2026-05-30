// =========================
// SELECT ELEMENTS
// =========================

const taskInput =
  document.getElementById("taskInput");

const addTaskBtn =
  document.getElementById("addTaskBtn");

const taskList =
  document.getElementById("taskList");

const filterButtons =
  document.querySelectorAll(".filters button");

// =========================
// APPLICATION STATE
// =========================

let tasks = JSON.parse(
  localStorage.getItem("tasks")
) || [];

let currentFilter = "all";

// =========================
// SAVE TASKS
// =========================

function saveTasks(){

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );

}

// =========================
// RENDER TASKS
// =========================

function renderTasks(){

  taskList.innerHTML = "";

  let filteredTasks = tasks;

  // Filter Logic

  if(currentFilter === "active"){

    filteredTasks =
      tasks.filter(task => !task.completed);

  }

  if(currentFilter === "completed"){

    filteredTasks =
      tasks.filter(task => task.completed);

  }

  // Create Dynamic Elements

  filteredTasks.forEach(task => {

    const li =
      document.createElement("li");

    li.classList.add("task-item");

    if(task.completed){

      li.classList.add("completed");

    }

    li.setAttribute("data-id", task.id);

    li.innerHTML = `

      <span>${task.text}</span>

      <div class="actions">

        <button class="complete-btn">
          ✓
        </button>

        <button class="edit-btn">
          Edit
        </button>

        <button class="delete-btn">
          Delete
        </button>

      </div>

    `;

    taskList.appendChild(li);

  });

}

// =========================
// ADD TASK
// =========================

function addTask(){

  const taskText =
    taskInput.value.trim();

  if(taskText === "") return;

  const newTask = {

    id: Date.now(),

    text: taskText,

    completed: false

  };

  tasks.push(newTask);

  saveTasks();

  renderTasks();

  taskInput.value = "";

}

// =========================
// EVENT: ADD TASK
// =========================

addTaskBtn.addEventListener(
  "click",
  addTask
);

// ENTER KEY SUPPORT

taskInput.addEventListener(
  "keypress",
  function(event){

    if(event.key === "Enter"){

      addTask();

    }

  }
);

// =========================
// EVENT DELEGATION
// =========================

taskList.addEventListener(
  "click",
  function(event){

    const target = event.target;

    const taskItem =
      target.closest(".task-item");

    const taskId =
      Number(taskItem.dataset.id);

    // COMPLETE TASK

    if(target.classList.contains("complete-btn")){

      tasks = tasks.map(task => {

        if(task.id === taskId){

          task.completed =
            !task.completed;

        }

        return task;

      });

    }

    // DELETE TASK

    if(target.classList.contains("delete-btn")){

      tasks = tasks.filter(
        task => task.id !== taskId
      );

    }

    // EDIT TASK

    if(target.classList.contains("edit-btn")){

      const updatedText =
        prompt("Edit your task:");

      if(updatedText){

        tasks = tasks.map(task => {

          if(task.id === taskId){

            task.text = updatedText;

          }

          return task;

        });

      }

    }

    saveTasks();

    renderTasks();

  }
);

// =========================
// FILTER BUTTONS
// =========================

filterButtons.forEach(button => {

  button.addEventListener(
    "click",
    function(){

      currentFilter =
        button.dataset.filter;

      renderTasks();

    }
  );

});

// =========================
// INITIAL RENDER
// =========================

renderTasks();