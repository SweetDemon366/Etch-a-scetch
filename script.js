let container = document.getElementById("sketchContainer");
let gridSize = document.getElementById("gridSize");
let input = document.querySelector("input");
let btn = document.querySelector("button");

let value = 16 // default value
gridSize.textContent = `${value} X ${value}`;

// default grid size
container.style.gridTemplateColumns = `repeat(${value}, 1fr)`;
container.style.gridTemplateRows = `repeat(${value}, 1fr)`;
setGridSize(value)

btn.addEventListener("click", (e) => {
    let error = document.getElementById("error");
    if (input.value > 100) {
        e.preventDefault();
        error.textContent = "Ошибка! Поле не может превышать 100Х100 пикселей"
        error.style.backgroundColor = "#FA8072"
        error.style.padding = "3px"
    } else {
        error.textContent = "";
        error.style.backgroundColor = "";

        value = input.value;
        gridSize.textContent = `${value} X ${value}`;
        container.innerHTML = '';
        container.style.gridTemplateColumns = `repeat(${value}, 1fr)`;
        container.style.gridTemplateRows = `repeat(${value}, 1fr)`;
        setGridSize(value);
    };
});

function setGridSize (value){
    for (i = 0; i < value * value; i++){
        let item = document.createElement("div");
        item.className = "item";
        container.appendChild(item);
        item.style.backgroundColor = "white";

        item.addEventListener("mouseenter", () => {
            item.style.backgroundColor = "black"
        });
    };
};