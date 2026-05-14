let container = document.querySelector("#scetchContainer");
let num = 16 * 16;

for (i = 0; i < num; i++){
    let item = document.createElement("div");
    item.className = "item";
    container.appendChild(item);
    item.style.backgroundColor = "white";

    item.addEventListener("mouseenter", () => {
        item.style.backgroundColor = "black"
    });
};