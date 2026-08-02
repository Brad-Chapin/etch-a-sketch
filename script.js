const buildGrid = function (rows, columns){
    let container = document.getElementById("grid-container");
    let totalCells = rows * columns;
    container.innerHTML = ""
    
    for (let i = 1  ; i <= totalCells; i++){
        let cell = document.createElement("div");
        cell.classList.add("grid-cell");

        cell.style.width = `calc(960px / ${columns})`;
        cell.style.height = `calc(960px / ${rows})`;

        container.appendChild(cell);
    };
};

buildGrid(16,16);

const container = document.getElementById('grid-container');

container.addEventListener('mousemove', (e) => {
  const target = e.target; 
  
  if (target && target.classList.contains('grid-cell')) {
    target.classList.add('trail');
    
    setTimeout(() => {
      target.classList.remove('trail');
    }, 400);
  }
});

const button = document.getElementById("newGrid");

button.addEventListener("click", (event)=> {
    let newDimension = prompt("Give me a new grid size! One number, no greater than 100, please.");
      if (newDimension === null) {
        return; 
    }
    newDimension = parseInt(newDimension);
    if (isNaN(newDimension) || newDimension > 100 || newDimension <= 0) {
        alert("Please enter a valid number between 1 and 100.");
        return;
    }
    else {
        buildGrid(newDimension, newDimension);
    }
});