const taskInput =
document.getElementById("taskInput");

const taskDate =
document.getElementById("taskDate");

const addBtn =
document.getElementById("addBtn");

const pendingTasks =
document.getElementById("pendingTasks");

const completedTasks =
document.getElementById("completedTasks");

const pendingCount =
document.getElementById("pendingCount");

const completedCount =
document.getElementById("completedCount");

let tasks =
JSON.parse(
localStorage.getItem("tasks")
) || [];

let editTaskId = null;

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function formatDate(dateString){

    if(!dateString)
    return "No Due Date";

    const date =
    new Date(dateString);

    return date.toLocaleString();
}

function renderTasks(){

    pendingTasks.innerHTML = "";
    completedTasks.innerHTML = "";

    let pending = 0;
    let completed = 0;

    tasks.forEach(task => {

        const li =
        document.createElement("li");

        li.className =
        `task ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
        <div class="task-info">

            <div class="task-title">
                ${task.title}
            </div>

            <div class="task-date">
                📅 ${formatDate(task.date)}
            </div>

        </div>

        <div class="actions">

            <button
            class="done-btn"
            onclick="toggleTask(${task.id})">

            ${task.completed ? "Undo" : "Done"}

            </button>

            <button
            class="edit-btn"
            onclick="editTask(${task.id})">

            Edit

            </button>

            <button
            class="delete-btn"
            onclick="deleteTask(${task.id})">

            Delete

            </button>

        </div>
        `;

        if(task.completed){

            completed++;
            completedTasks.appendChild(li);

        }else{

            pending++;
            pendingTasks.appendChild(li);
        }
    });

    pendingCount.textContent =
    `${pending} Pending`;

    completedCount.textContent =
    `${completed} Completed`;
}

function addTask(){

    const title =
    taskInput.value.trim();

    if(title === ""){

        alert("Please enter a task.");
        return;
    }

    if(editTaskId){

        const task =
        tasks.find(
        task => task.id === editTaskId
        );

        task.title = title;
        task.date = taskDate.value;

        editTaskId = null;

        addBtn.textContent =
        "Add Task";

    }else{

        tasks.push({

            id: Date.now(),

            title,

            date: taskDate.value,

            completed:false
        });
    }

    saveTasks();

    renderTasks();

    taskInput.value = "";
    taskDate.value = "";
}

function toggleTask(id){

    tasks = tasks.map(task => {

        if(task.id === id){

            task.completed =
            !task.completed;
        }

        return task;
    });

    saveTasks();

    renderTasks();
}

function editTask(id){

    const task =
    tasks.find(
    task => task.id === id
    );

    taskInput.value =
    task.title;

    taskDate.value =
    task.date;

    editTaskId =
    task.id;

    addBtn.textContent =
    "Update Task";
}

function deleteTask(id){

    tasks =
    tasks.filter(
    task => task.id !== id
    );

    saveTasks();

    renderTasks();
}

addBtn.addEventListener(
"click",
addTask
);

renderTasks();