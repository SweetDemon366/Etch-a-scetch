let container = document.getElementById("scetchContainer");

let value = 16 // default value

// default grid size
container.style.gridTemplateColumns = `repeat(${value}, 1fr)`;
container.style.gridTemplateRows = `repeat(${value}, 1fr)`;
setGridSize(value)

let gridSize = document.getElementById("gridSize");
let num = document.querySelector("input");
let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    value = num.value;
    gridSize.textContent = `Grid size is ${value} X ${value}`;
    container.innerHTML = '';
    container.style.gridTemplateColumns = `repeat(${value}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${value}, 1fr)`;
    setGridSize(value);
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