const input = document.getElementById("taskInput");
const button = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Function to Add Task
function addTask(){

    const task = input.value.trim();

    if(task === ""){
        alert("Please enter a task");
        return;
    }

    // Create List Item
    const li = document.createElement("li");
    li.className = "list-group-item";

    // Create Task Text
    const span = document.createElement("span");
    span.className = "task-text";
    span.innerText = task;

    // Mark as Completed
    span.addEventListener("click", function(){
        span.classList.toggle("completed");
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function(){
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    input.value = "";
    input.focus();
}

// Add Button
button.addEventListener("click", addTask);

// Press Enter
input.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        addTask();
    }

});