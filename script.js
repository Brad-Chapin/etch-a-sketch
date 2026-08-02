const buildGrid = function (rows, columns){
    let container = document.getElementById("grid-container");
    let totalCells = rows * columns;

    for (let i = 1  ; i <= totalCells; i++){
        let cell = document.createElement("div");
        cell.classList.add("grid-cell");

        cell.style.width = `calc(960px / ${columns})`;
        cell.style.height = `calc(960px / ${rows})`;

        container.appendChild(cell);
    };
};

buildGrid(16,16);