function addTask() {

    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const taskList = document.getElementById("taskList");

    // Create list item
    const li = document.createElement("li");

    // Task text
    const span = document.createElement("span");
    span.innerText = taskText;
    span.classList.add("task-text");

    // Actions div
    const actions = document.createElement("div");
    actions.classList.add("actions");

    // Complete button
    const completeBtn = document.createElement("button");
    completeBtn.innerText = "Done";
    completeBtn.classList.add("complete-btn");

    completeBtn.onclick = function () {
        span.classList.toggle("completed");
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.onclick = function () {
        li.remove();
    };

    // Append buttons
    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    // Append all
    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
}