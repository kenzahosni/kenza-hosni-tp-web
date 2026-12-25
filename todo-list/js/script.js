
// ==============================
// 1. GET HTML ELEMENTS
// ==============================

const taskForm = document.getElementById("task-form");
const taskTitle = document.getElementById("task-title");
const taskDescription = document.getElementById("task-description");
const taskPriority = document.getElementById("task-priority");
const taskDate = document.getElementById("task-date");
const taskList = document.getElementById("task-list");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const remainingCount = document.getElementById("remaining-count");

const progressPercentage = document.getElementById("progress-percentage");
const progressFill = document.getElementById("progress-fill");

const filterButtons = document.querySelectorAll(".filter-button");


// ==============================
// 2. LOAD SAVED TASKS
// ==============================

let tasks = [];

try {
    const savedTasks = localStorage.getItem("focusflow-tasks");
    tasks = savedTasks ? JSON.parse(savedTasks) : [];

    if (!Array.isArray(tasks)) {
        tasks = [];
    }
} catch (error) {
    tasks = [];
}

let currentFilter = "all";


// ==============================
// 3. SAVE TASKS
// ==============================

function saveTasks() {
    localStorage.setItem("focusflow-tasks", JSON.stringify(tasks));
}


// ==============================
// 4. ADD A NEW TASK
// ==============================

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = taskTitle.value.trim();
    const description = taskDescription.value.trim();
    const priority = taskPriority.value;
    const dueDate = taskDate.value;

    if (title === "") {
        alert("Please enter a task title.");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        description: description,
        priority: priority,
        dueDate: dueDate,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskForm.reset();
});


// ==============================
// 5. DISPLAY TASKS
// ==============================

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    if (filteredTasks.length === 0) {
        const emptyState = document.createElement("div");
        emptyState.className = "empty-state";

        const icon = document.createElement("span");
        icon.className = "empty-icon";
        icon.textContent = "✦";

        const heading = document.createElement("h3");
        heading.textContent = tasks.length === 0
            ? "No tasks yet"
            : "Nothing to show";

        const message = document.createElement("p");
        message.textContent = tasks.length === 0
            ? "Add your first task and start making progress!"
            : "There are no tasks in this filter.";

        emptyState.append(icon, heading, message);
        taskList.appendChild(emptyState);

    } else {

        filteredTasks.forEach(function (task) {

            const taskItem = document.createElement("article");
            taskItem.className = "task-item";

            if (task.completed) {
                taskItem.classList.add("completed");
            }

            // Completion checkbox
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "task-checkbox";
            checkbox.checked = task.completed;
            checkbox.setAttribute("aria-label", "Mark task as completed");

            checkbox.addEventListener("change", function () {
                toggleTask(task.id);
            });

            // Task information
            const taskContent = document.createElement("div");
            taskContent.className = "task-content";

            const heading = document.createElement("h3");
            heading.textContent = task.title;

            taskContent.appendChild(heading);

            if (task.description) {
                const description = document.createElement("p");
                description.textContent = task.description;
                taskContent.appendChild(description);
            }

            // Priority and due date
            const taskMeta = document.createElement("div");
            taskMeta.className = "task-meta";

            const priorityBadge = document.createElement("span");
            priorityBadge.className = "priority-badge priority-" + task.priority;
            priorityBadge.textContent =
                task.priority.charAt(0).toUpperCase() + task.priority.slice(1);

            taskMeta.appendChild(priorityBadge);

            if (task.dueDate) {
                const dueDate = document.createElement("span");
                dueDate.className = "due-date";

                const dateParts = task.dueDate.split("-");
                dueDate.textContent =
                    "Due: " + dateParts[2] + "/" + dateParts[1] + "/" + dateParts[0];

                taskMeta.appendChild(dueDate);
            }

            taskContent.appendChild(taskMeta);

            // Edit and delete buttons
            const actions = document.createElement("div");
            actions.className = "task-actions";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.textContent = "✎";
            editButton.title = "Edit task";
            editButton.setAttribute("aria-label", "Edit task");

            editButton.addEventListener("click", function () {
                editTask(task.id);
            });

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.textContent = "×";
            deleteButton.title = "Delete task";
            deleteButton.setAttribute("aria-label", "Delete task");
            deleteButton.classList.add("delete-button");

            deleteButton.addEventListener("click", function () {
                deleteTask(task.id);
            });

            actions.append(editButton, deleteButton);

            taskItem.append(checkbox, taskContent, actions);
            taskList.appendChild(taskItem);
        });
    }

    updateStatistics();
}


// ==============================
// 6. COMPLETE OR UNCOMPLETE TASK
// ==============================

function toggleTask(id) {

    tasks = tasks.map(function (task) {
        if (task.id === id) {
            task.completed = !task.completed;
        }

        return task;
    });

    saveTasks();
    renderTasks();
}


// ==============================
// 7. DELETE A TASK
// ==============================

function deleteTask(id) {

    const confirmed = confirm("Are you sure you want to delete this task?");

    if (!confirmed) {
        return;
    }

    tasks = tasks.filter(function (task) {
        return task.id !== id;
    });

    saveTasks();
    renderTasks();
}


// ==============================
// 8. EDIT A TASK
// ==============================

function editTask(id) {

    const task = tasks.find(function (item) {
        return item.id === id;
    });

    if (!task) {
        return;
    }

    const newTitle = prompt("Edit task title:", task.title);

    if (newTitle === null) {
        return;
    }

    if (newTitle.trim() === "") {
        alert("The task title cannot be empty.");
        return;
    }

    const newDescription = prompt(
        "Edit task description:",
        task.description
    );

    if (newDescription === null) {
        return;
    }

    task.title = newTitle.trim();
    task.description = newDescription.trim();

    saveTasks();
    renderTasks();
}


// ==============================
// 9. FILTER TASKS
// ==============================

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        renderTasks();
    });
});


// ==============================
// 10. UPDATE STATISTICS
// ==============================

function updateStatistics() {

    const total = tasks.length;

    const completed = tasks.filter(function (task) {
        return task.completed;
    }).length;

    const remaining = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    totalCount.textContent = total;
    completedCount.textContent = completed;
    remainingCount.textContent = remaining;

    progressPercentage.textContent = percentage + "%";
    progressFill.style.width = percentage + "%";
}


// ==============================
// 11. INITIAL DISPLAY
// ==============================

renderTasks();
