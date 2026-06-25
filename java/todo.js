// Variable to store selected task for editing
let selectedTask = null;


// Function to add a task
function addTask()
{
    let input = document.getElementById("task");

    let text = input.value;

    if(text == "")
    {
        alert("Please enter a task");
        return;
    }


    // Create a new list element
    let li = document.createElement("li");

    li.innerHTML = text;


    // When a task is clicked, select it
    li.onclick = function()
    {
        selectedTask = li;
        input.value = li.innerHTML;
    };


    // Add the task to the list
    document.getElementById("list").appendChild(li);


    // Clear the text box
    input.value = "";
}


// Function to edit a selected task
function editTask()
{
    let input = document.getElementById("task");

    if(selectedTask == null)
    {
        alert("Select a task first");
        return;
    }


    selectedTask.innerHTML = input.value;

    input.value = "";

    selectedTask = null;
}


// Function to remove the selected task
function removeTask()
{
    if(selectedTask == null)
    {
        alert("Select a task to remove");
        return;
    }


    selectedTask.remove();

    selectedTask = null;


    document.getElementById("task").value = "";
}