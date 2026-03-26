console.log("Portfolio Loaded");

function press(value) {
    document.getElementById("result").value += value;
}

function calculate() {
    let x = document.getElementById("result").value;
    document.getElementById("result").value = eval(x);
}

function clearAll() {
    document.getElementById("result").value = "";
}

function addTask() {
    let task = document.getElementById("task").value;
    if (task === "") return;
    let li = document.createElement("li");
    li.innerHTML = task + "<span class='delete' onclick='this.parentElement.remove()'>❌</span>";
    document.getElementById("list").appendChild(li);
    document.getElementById("task").value = "";
}