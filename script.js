const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");


function addTask() {

    if (inputBox.value.trim() === "") {
        alert("You must write something!");
        return;
    }

    let li = document.createElement("li");
    li.innerHTML = inputBox.value.trim();
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);

    inputBox.value = "";
    inputBox.focus();

    saveData();
  
}


inputBox.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});


listContainer.addEventListener("click", function (e) {

    if (e.target.tagName === "LI") {

        e.target.classList.toggle("checked");
        saveData();
      

    }

    else if (e.target.tagName === "SPAN") {

        if (confirm("Delete this task?")) {
            e.target.parentElement.remove();
            saveData();
           
        }

    }

}, false);



function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}



function showTask() {
    listContainer.innerHTML = localStorage.getItem("data");
  
}





function clearAll() {

    if (confirm("Delete all tasks?")) {

        listContainer.innerHTML = "";
        saveData();
     
    }

}

showTask();