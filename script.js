const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value === ' '){
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove(); 
        saveData();
    }
}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();

function saveEditedTask(input) {
    let li = input.parentElement;
    let newSpan = document.createElement("span");
    newSpan.textContent = input.value;
    newSpan.classList.add("task-text");

    input.replaceWith(newSpan);
    saveData();
}

// Save to localStorage
function saveData() {
    localStorage.setItem("tasks", listContainer.innerHTML);
    localStorage.setItem("filter", currentFilter);
    localStorage.setItem("darkMode", darkModeSwitch.checked);
}

// Load from localStorage
function showTask() {
    listContainer.innerHTML = localStorage.getItem("tasks") || "";
    currentFilter = localStorage.getItem("filter") || "all";

    if (localStorage.getItem("darkMode") === "true") {
        document.body.classList.add("dark-mode");
        darkModeSwitch.checked = true;
    }

    applyFilter();
}
showTask();

// Filters
function setFilter(filter) {
    currentFilter = filter;
    applyFilter();
    saveData();
}

function applyFilter() {
    let tasks = listContainer.getElementsByTagName("li");
    for (let task of tasks) {
        switch (currentFilter) {
            case "active":
                task.style.display = task.classList.contains("checked") ? "none" : "flex";
                break;
            case "completed":
                task.style.display = task.classList.contains("checked") ? "flex" : "none";
                break;
            default:
                task.style.display = "flex";
        }
    }
}

// Dark mode toggle
darkModeSwitch.addEventListener("change", function () {
    document.body.classList.toggle("dark-mode", darkModeSwitch.checked);
    saveData();
});

