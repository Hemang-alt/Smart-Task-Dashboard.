function addTask() {
    // 1. Find the input box and the list bucket
    const input = document.getElementById('userInput');
    const list = document.getElementById('taskList');

    // 2. Check if the box is empty
    if (input.value === "") {
        alert("Type something first!");
        return; // Stop here if empty
    }

    // 3. Make a new list item (li)
    const li = document.createElement('li');
    li.innerText = input.value; // Put your text in it

    // 4. Make a delete button
    const delBtn = document.createElement('button');
    delBtn.innerText = "Delete";

    // 5. Tell the button what to do when clicked
    delBtn.onclick = function() {
        list.removeChild(li); // Basic way to remove a child from a list
        saveTasks(); // Update memory
    };

    // 6. Put the button inside the li, and li inside the list
    li.appendChild(delBtn);
    list.appendChild(li);

    // 7. Clear the box and save
    input.value = "";
    saveTasks();
}

function saveTasks() {
    const allItems = document.querySelectorAll('li'); // Grab every li tag
    const taskArray = [];

    for (let i = 0; i < allItems.length; i++) {
        // Just take the text part, skip the button text.log()
        taskArray.push(allItems[i].firstChild.textContent);
    }

    // Turn the list into a string and save it
    localStorage.setItem("myTasks", JSON.stringify(taskArray));
}
// This function runs automatically when the script loads
function loadTasks() {
    const data = localStorage.getItem("myTasks"); // Get the string
    
    if (data) {
        const tasks = JSON.parse(data); // Turn string back to a list
        
        for (let i = 0; i < tasks.length; i++) {
            // Repeat the same basic building steps as above
            const list = document.getElementById('taskList');
            const li = document.createElement('li');
            li.innerText = tasks[i];

            const delBtn = document.createElement('button');
            delBtn.innerText = "Delete";
            delBtn.onclick = function() {
                list.removeChild(li);
                saveTasks();
            };

            li.appendChild(delBtn);
            list.appendChild(li);
        }
    }
}

// Run this immediately when the page opens
loadTasks();