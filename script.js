let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    const title =
        document.getElementById("taskTitle").value;

    const description =
        document.getElementById("taskDescription").value;

    const priority =
        document.getElementById("taskPriority").value;

    const dueDate =
        document.getElementById("taskDate").value;

    if (title.trim() === "") {
        alert("Enter task title");
        return;
    }

    tasks.push({
        id: Date.now(),
        title,
        description,
        priority,
        dueDate,
        completed: false
    });

    saveTasks();
    renderTasks();

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDescription").value = "";
}

function renderTasks() {

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");

        li.className =
            `task ${task.priority.toLowerCase()} 
            ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <h3>${task.title}</h3>

            <p>${task.description}</p>

            <p>Priority: ${task.priority}</p>

            <p>Due Date: ${task.dueDate || "Not Set"}</p>

            <button onclick="toggleTask(${task.id})">
                ${task.completed ? "Active" : "Complete"}
            </button>

            <button onclick="editTask(${task.id})">
                Edit
            </button>

            <button onclick="deleteTask(${task.id})">
                Delete
            </button>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(id) {

    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveTasks();
    renderTasks();
}

function editTask(id) {

    const task = tasks.find(t => t.id === id);

    const newTitle =
        prompt("Edit Title", task.title);

    const newDescription =
        prompt("Edit Description", task.description);

    if (newTitle !== null) {
        task.title = newTitle;
    }

    if (newDescription !== null) {
        task.description = newDescription;
    }

    saveTasks();
    renderTasks();
}

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

renderTasks();