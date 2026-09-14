(function () {

    // Load todos from localStorage
    const todos = JSON.parse(localStorage.getItem("todos")) || [];

    const todoContainer = document.getElementById("todo");

    // Heading
    const heading = document.createElement("h1");
    heading.textContent = "📝 My Todo List";

    // Statistics
    const stats = document.createElement("p");
    stats.className = "stats";

    // Task Input
    const inputTask = document.createElement("input");
    inputTask.type = "text";
    inputTask.placeholder = "Enter your task...";

    // Deadline Input
    const deadlineInput = document.createElement("input");
    deadlineInput.type = "date";

    // Add Button
    const addBtn = document.createElement("button");
    addBtn.textContent = "Add Task";

    // Task List
    const todoList = document.createElement("div");
    todoList.className = "todo-list";

    todoContainer.append(
        heading,
        stats,
        inputTask,
        deadlineInput,
        addBtn,
        todoList
    );

    // Save to Local Storage
    function saveTodos() {
        localStorage.setItem("todos", JSON.stringify(todos));
    }

    // Update Statistics
    function updateStats() {

        const completed = todos.filter(todo => todo.completed).length;
        const pending = todos.length - completed;

        stats.innerHTML =
            `📋 Total: ${todos.length} | ✅ Completed: ${completed} | ⏳ Pending: ${pending}`;
    }

    // Render Task
    function renderTask(taskObj) {

        const todoItem = document.createElement("div");
        todoItem.className = "todo-item";

        const today = new Date().toISOString().split("T")[0];

        if (!taskObj.completed && taskObj.deadline < today) {
            todoItem.classList.add("overdue");
        }

        const taskInfo = document.createElement("div");

        const taskText = document.createElement("p");
        taskText.textContent = taskObj.text;

        if (taskObj.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.color = "gray";
        }

        const deadline = document.createElement("small");
        deadline.innerHTML = "📅 Deadline: " + taskObj.deadline;

        taskInfo.append(taskText, deadline);

        // Buttons
        const btnBox = document.createElement("div");

        const completeBtn = document.createElement("button");
        completeBtn.textContent = taskObj.completed
            ? "Completed"
            : "Complete";

        completeBtn.className = "complete";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        // Complete Task
        completeBtn.addEventListener("click", function () {

            taskObj.completed = !taskObj.completed;

            saveTodos();
            updateStats();

            todoList.innerHTML = "";
            todos.forEach(renderTask);

        });

        // Edit Task
        editBtn.addEventListener("click", function () {

            const editInput = document.createElement("input");
            editInput.type = "text";
            editInput.value = taskObj.text;

            const editDate = document.createElement("input");
            editDate.type = "date";
            editDate.value = taskObj.deadline;

            const saveBtn = document.createElement("button");
            saveBtn.textContent = "Save";

            todoItem.innerHTML = "";
            todoItem.append(editInput, editDate, saveBtn);

            editInput.focus();

            saveBtn.addEventListener("click", function () {

                const newTask = editInput.value.trim();

                if (newTask === "") {
                    alert("Task cannot be empty!");
                    return;
                }

                taskObj.text = newTask;
                taskObj.deadline = editDate.value;

                saveTodos();

                todoList.innerHTML = "";
                todos.forEach(renderTask);

                updateStats();

            });
        });
                    // Delete Task
        deleteBtn.addEventListener("click", function () {

            const index = todos.indexOf(taskObj);

            if (index !== -1) {
                todos.splice(index, 1);
                saveTodos();
            }

            todoList.innerHTML = "";
            todos.forEach(renderTask);

            updateStats();

        });

        btnBox.append(completeBtn, editBtn, deleteBtn);

        todoItem.append(taskInfo, btnBox);

        todoList.prepend(todoItem);

    }

    // Add Task
    function addTodo() {

        const task = inputTask.value.trim();
        const deadline = deadlineInput.value;

        if (task === "") {
            alert("Please enter a task!");
            return;
        }

        if (deadline === "") {
            alert("Please select a deadline!");
            return;
        }

        todos.unshift({
            text: task,
            deadline: deadline,
            completed: false
        });

        saveTodos();

        todoList.innerHTML = "";
        todos.forEach(renderTask);

        updateStats();

        inputTask.value = "";
        deadlineInput.value = "";

        inputTask.focus();

    }

    // Add Button
    addBtn.addEventListener("click", addTodo);

    // Enter Key
    inputTask.addEventListener("keydown", function (e) {

        if (e.key === "Enter") {
            addTodo();
        }

    });

    // Load Saved Tasks
    todos.forEach(renderTask);

    updateStats();

})();

