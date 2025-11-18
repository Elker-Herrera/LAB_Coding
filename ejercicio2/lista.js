const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", () => {
    const texto = input.value;

    if (texto === "") return;

    const li = document.createElement("li");
    li.className = "list-group-item";

    li.textContent = texto;

    const btn = document.createElement("button");
    btn.textContent = "X";
    btn.className = "btn btn-danger btn-sm float-end";

    btn.addEventListener("click", () => {
        li.remove();
    });

    li.appendChild(btn);
    taskList.appendChild(li);

    input.value = "";
});