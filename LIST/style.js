function add() {
    const taskInput = document.querySelector(".taskInput");
    const taskInputvalue = taskInput.value.trim();
    if (taskInputvalue !== "") {
        const ul = document.querySelector(".list");
        const li = document.createElement("li");
        li.innerHTML =
            '<input type="checkbox">  ' + taskInputvalue + ' <button onclick="deletetask(this)">delete</button>';
        ul.appendChild(li);

        taskInput.value = "";
    } else {
        alert("please add a task");
    }
}
const deletetask = (btn) => {
    const li = btn.parentNode;
    li.parentNode.removeChild(li);
};
const deletetaskchecked = () => {
    const a = document.querySelector(".list");
    const checkboxes = document.querySelectorAll('input[type="checkbox"]:checked');
    checkboxes.forEach((check) => {
        const li = check.parentNode;
        li.parentNode.removeChild(li);
    });
};
