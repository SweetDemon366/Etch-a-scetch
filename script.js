let container = document.querySelector("#scetchContainer");
let num = 17;

for (i = 0; i < num; i++){
    let item = document.createElement("div");
    item.className = "item";
    container.appendChild(item);
    item.style.backgroundColor = "green";
    item.style.flex = "0 0 calc(100% / 16 - 5px)"
    item.textContent = "AbCDeFG"
};