let addBtn = document.getElementById("addButton");
let inputField = document.getElementById("inputField");
let todoContainer = document.getElementById("todoContainer");
let clearBtn = document.getElementById("clrButton");

function addTodo() {
    const inputValue = inputField.value.trim();
    if (inputValue === "") return;

    const listItem = document.createElement("li");
    listItem.textContent = inputValue;

    // Удаление элемента по клику (по желанию)
    listItem.addEventListener("click", () => {
        listItem.remove();
    });

    todoContainer.appendChild(listItem);
    inputField.value = "";
}

// Обработка клика мышкой
addBtn.addEventListener("click", addTodo);

// Обработка Enter на клавиатуре
inputField.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTodo();
    }
});

clearBtn.addEventListener("click", (e) => {
    todoContainer.innerHTML = "";
})
