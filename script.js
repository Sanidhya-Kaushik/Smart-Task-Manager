let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    const message = document.getElementById("message");

    if (input.value.trim() === "") {
        message.textContent = "Please enter a task!";
        return;
    }

    message.textContent = "";
    tasks.push(input.value);
    input.value = "";

    displayTasks();
}

function displayTasks() {
    const list = document.getElementById("taskList");
    const count = document.getElementById("taskCount");

    list.innerHTML = "";

    if (tasks.length === 0) {
        list.innerHTML = "<li>No tasks available</li>";
    }

    for (let i = 0; i < tasks.length; i++) {
        const li = document.createElement("li");

        li.textContent = tasks[i];

        const btnDiv = document.createElement("div");
        btnDiv.className = "task-buttons";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "✓";
        completeBtn.onclick = function () {
            li.classList.toggle("completed");
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✕";
        deleteBtn.onclick = function () {
            tasks.splice(i, 1);
            displayTasks();
        };

        btnDiv.appendChild(completeBtn);
        btnDiv.appendChild(deleteBtn);

        li.appendChild(btnDiv);
        list.appendChild(li);
    }

    count.textContent = tasks.length;
}