const redX = "<svg viewBox=\"0 0 100 100\" class=\"redObject\"><line x1=\"20\" y1=\"20\" x2=\"80\" y2=\"80\" /><line x1=\"80\" y1=\"20\" x2=\"20\" y2=\"80\" /></svg>";
const blueO = "<svg viewBox=\"0 0 100 100\" class=\"BlueObject\"><circle cx=\"50\" cy=\"50\" r=\"35\" fill=\"none\" /></svg>";
const changeColor = (input) => input.innerHTML = turn ? redX : blueO;

let rows = [0, 0, 0]; // each 0 for diff row
let collums = [0, 0, 0]; // the same thing nga
let diagonal = [0, 0]; // theres only \ and / diagonals

const stopGame = (inputs) => {
    inputs.forEach(input => {
        input.classList.remove('empty');
    });
}

const logic = (input) => {
    const id = Number(input.id);

    if (id < 3) {
        rows[0] += turn ? 1 : -1;
    } else if (id >= 6) {
        rows[2] += turn ? 1 : -1;
    } else {
        rows[1] += turn ? 1 : -1;
    }

    if (id % 3 === 0) {
        collums[0] += turn ? 1 : -1;
    } else if (id % 3 === 1) {
        collums[1] += turn ? 1 : -1;
    } else {
        collums[2] += turn ? 1 : -1;
    }

    // diagonal 4 is a part of both of them
    if (id === 0 || id === 4 || id === 8) {
        diagonal[0] += turn ? 1 : -1;
    }

    if (id === 2 || id === 4 || id === 6) {
        diagonal[1] += turn ? 1 : -1;
    }
}

const inputs = document.querySelectorAll(".input");
const showTurn = document.getElementById("showTurn");
const aboveTurn = document.getElementById("aboveTurn");
let result = document.getElementById("result");
let turnNumber = 0;
let turn = true;                     // true / 1 for Red X and false / 0 for Blue O

inputs.forEach(input => {
    input.addEventListener('click', () => {

        if (input.classList.contains('empty')) {

            input.classList.remove('empty');
            changeColor(input);
            showTurn.classList.toggle("blue");

            logic(input);

            turn = !turn;
            turnNumber++;
            showTurn.innerText = turn ? "Křížek" : "Kolečko";

            if (rows.includes(3) || collums.includes(3) || diagonal.includes(3)) {
                result.innerText = "Křížek vyhrál";
                aboveTurn.innerText = "";
                stopGame(inputs);
            } else if (rows.includes(-3) || collums.includes(-3) || diagonal.includes(-3)) {
                result.innerText = "Kolečko vyhrálo";
                aboveTurn.innerText = "";
                stopGame(inputs);
            } else if (turnNumber === 9) {
                result.innerText = "Remíza";
                aboveTurn.innerText = "";
                stopGame(inputs);
            }
        }
    })
})

function restart() {
    window.location.reload();
}