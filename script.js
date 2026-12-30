// Select DOM elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const tasksCount = document.getElementById("tasksCount");
const filterBtns = document.querySelectorAll(".filter-btn");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");

// Variable to store current filter
let currentFilter = "all";

// Add task when clicking the Add button
addBtn.addEventListener("click", function () {
    addTask();
});

// Add task when pressing Enter key
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Function to add a new task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item (li)
    const li = document.createElement("li");
    li.classList.add("task-item");

    // Create left div for checkbox and text
    const leftDiv = document.createElement("div");
    leftDiv.classList.add("task-left");

    // Create checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text span
    const span = document.createElement("span");
    span.classList.add("task-text");
    span.textContent = taskText;

    // Toggle completed status when checkbox changes
    checkbox.addEventListener("change", function () {
        if (checkbox.checked) {
            li.classList.add("completed");
        } else {
            li.classList.remove("completed");
        }
        updateUI();
    });

    // Toggle completed status when clicking on the text
    span.addEventListener("click", function () {
        checkbox.checked = !checkbox.checked;
        li.classList.toggle("completed");
        updateUI();
    });

    // Create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateUI();
    });

    // Append elements
    leftDiv.appendChild(checkbox);
    leftDiv.appendChild(span);
    li.appendChild(leftDiv);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

    updateUI();
}

// Filter buttons event listeners
for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
        // Remove active class from all buttons
        for (let j = 0; j < filterBtns.length; j++) {
            filterBtns[j].classList.remove("active");
        }
        // Add active class to clicked button
        this.classList.add("active");

        currentFilter = this.getAttribute("data-filter");
        applyFilter();
    });
}

// Function to show/hide tasks based on filter
function applyFilter() {
    const tasks = taskList.querySelectorAll(".task-item");

    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];
        const isCompleted = task.classList.contains("completed");

        if (currentFilter === "all") {
            task.style.display = "flex";
        } else if (currentFilter === "active") {
            if (isCompleted) {
                task.style.display = "none";
            } else {
                task.style.display = "flex";
            }
        } else if (currentFilter === "completed") {
            if (isCompleted) {
                task.style.display = "flex";
            } else {
                task.style.display = "none";
            }
        }
    }
}

// Clear all completed tasks
clearCompletedBtn.addEventListener("click", function () {
    const completedTasks = taskList.querySelectorAll(".task-item.completed");

    for (let i = 0; i < completedTasks.length; i++) {
        completedTasks[i].remove();
    }

    updateUI();
});

// Update empty message, remaining tasks count, and filter
function updateUI() {
    const allTasks = taskList.querySelectorAll(".task-item");
    const completedTasks = taskList.querySelectorAll(".task-item.completed");
    const remaining = allTasks.length - completedTasks.length;

    // Update counter text
    if (remaining === 1) {
        tasksCount.textContent = "1 task remaining";
    } else {
        tasksCount.textContent = remaining + " tasks remaining";
    }

    // Show or hide empty message
    if (allTasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    applyFilter();
}
