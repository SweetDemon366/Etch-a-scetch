let container = document.getElementById("sketchContainer");
let gridSize = document.getElementById("gridSize");
let colorPicker = document.getElementById("colorPicker");
let gridBtn = document.querySelectorAll(".grid");
let colorMode = document.getElementById ("colorModeBtn");
let rainbowMode = document.getElementById("rainbowModeBtn");
let opacityMode = document.getElementById("opacityModeBtn");
let modes = document.querySelectorAll(".modeBtn");

let value = 0;

colorPicker.addEventListener("mouseover", () => {
    colorPicker.style.transform = 'scale(1.2)';
    colorPicker.style.transition = 'transform 0.3s ease'
});

colorPicker.addEventListener("mouseout", () => {
    colorPicker.style.transform = "scale(1)"
});

gridBtn.forEach(btn => {
    btn.addEventListener("click", () => {
        gridBtn.forEach(btn => btn.classList.remove("active"));

        btn.classList.add("active");
        
        value = btn.dataset.size;
        gridSize.textContent = `${value} X ${value}`;
        container.innerHTML = '';
        container.style.gridTemplateColumns = `repeat(${value}, 1fr)`;
        container.style.gridTemplateRows = `repeat(${value}, 1fr)`;
        setGridSize(value);
    });
});

modes.forEach(mode => {
    mode.addEventListener("click", () => {
        modes.forEach(btn => btn.classList.remove("active") );

        mode.classList.add("active")
    });
});

function defaultGridSize (value) {
    gridSize.textContent = `${value} X ${value}`;
    container.style.gridTemplateColumns = `repeat(${value}, 1fr)`;
    container.style.gridTemplateRows = `repeat(${value}, 1fr)`;
    setGridSize(value);
};

function setGridSize (value){
    for (i = 0; i < value * value; i++){
        addPixel()
    };
};

let addPixel = () => {
    let item = document.createElement("div");
    item.className = "item";
    item.style.backgroundColor = "white";
    item.addEventListener("mouseenter", () => {
        if (colorMode.classList.contains("active")) {
            item.style.backgroundColor = colorPicker.value;
            item.style.opacity = 1;
        } else if (rainbowMode.classList.contains("active")) {
            let randomR = Math.floor(Math.random() * 256);
            let randomG = Math.floor(Math.random() * 256);
            let randomB = Math.floor(Math.random() * 256);
            item.style.backgroundColor = `rgb(${randomR}, ${randomG}, ${randomB})`;
            item.style.opacity = 1;
        } else if (opacityMode.classList.contains("active")) {
            item.style.backgroundColor = colorPicker.value;
            let opacity = +item.style.opacity || 0;

            if (opacity < 1) {
                opacity += 0.1;
                if (opacity > 1) opacity = 1;

                item.style.opacity = opacity;
            }
        };
        });
    container.appendChild(item);
}

function setColor () {
    
};

defaultGridSize(16);