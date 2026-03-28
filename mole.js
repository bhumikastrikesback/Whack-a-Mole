/* currMoleTile --> where mole is currently
currPlantTile --> where plant is
score --> player score
gameOver --> stops game when true */



let currMoleTile;
let currPlantTile;
let score = 0;
let gameOver = false;

//As soon as page loads → setGame() runs

window.onload = function() {
    setGame();
}

function setGame() {
    //set up the grid in html
    /*  Loop runs 9 times → creates 9 boxes
        Each box:
        is a <div>
        gets ID from "0" to "8"
        gets a click handler */
    for (let i = 0; i < 9; i++) { //i goes from 0 to 8, stops at 9
        //<div id="0-8"></div>
        let tile = document.createElement("div");
        tile.id = i.toString();
        tile.addEventListener("click", selectTile);
        document.getElementById("board").appendChild(tile);
    }
    /* Every 1 sec --> mole moves
       Every 2 sec --> plant moves */
    setInterval(setMole, 1000); // 1000 miliseconds = 1 second, every 1 second call setMole
    setInterval(setPlant, 2000); // 2000 miliseconds = 2 seconds, every 2 second call setPlant
}

function getRandomTile() {
    //math.random --> 0-1 --> (0-1) * 9 = (0-9) --> round down to (0-8) integers
    /* Math.random() → 0 to 1 * 9 -->0 to 8.999
       floor() --> 0-8 integer
       Returns random tile ID */
    let num = Math.floor(Math.random() * 9);
    return num.toString();
}

function setMole() {
    if (gameOver) {
        return;
    }
    //Removes previous mole
    if (currMoleTile) {
        currMoleTile.innerHTML = "";
    }
    //Creates mole image
    let mole = document.createElement("img");
    mole.src = "monty-mole.png";

    let num = getRandomTile();
    if (currPlantTile && currPlantTile.id == num) {
        return;
    }
    currMoleTile = document.getElementById(num);
    currMoleTile.appendChild(mole);
}

function setPlant() {
    if (gameOver) {
        return;
    }
    if (currPlantTile) {
        currPlantTile.innerHTML = "";
    }
    let plant = document.createElement("img");
    plant.src = "piranha-plant.png";

    let num = getRandomTile();
    // Prevents mole and plant overlapping
    if (currMoleTile && currMoleTile.id == num) {
        return;
    }
    currPlantTile = document.getElementById(num);
    currPlantTile.appendChild(plant);
}

function selectTile() {
    if (gameOver) {
        return;
    }
    if (this == currMoleTile) {
        score += 10;
        document.getElementById("score").innerText = score.toString(); //update score html
    }
    else if (this == currPlantTile) {
        document.getElementById("score").innerText = "GAME OVER: " + score.toString(); //update score html
        gameOver = true;
    }
}