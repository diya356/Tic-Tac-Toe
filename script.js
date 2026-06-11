const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restart");

let currentPlayer = "🍉";
let gameActive = true;

let gameState = ["","","","","","","","",""];

const winningConditions = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];


function launchConfetti() {

    confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.2, y: 0.6 }
    });

    confetti({
        particleCount: 100,
        spread: 70,
        origin: { x: 0.8, y: 0.6 }
    });

    setTimeout(() => {
        confetti({
            particleCount: 200,
            spread: 120,
            origin: { y: 0.6 }
        });
    }, 300);
}

function handleCellClick(){

    const index = this.getAttribute("data-index");

    if(gameState[index] !== "" || !gameActive){
        return;
    }

    gameState[index] = currentPlayer;
    this.textContent = currentPlayer;

    checkWinner();
}

function checkWinner(){

    let winnerFound = false;

    for(let condition of winningConditions){

        let a = gameState[condition[0]];
        let b = gameState[condition[1]];
        let c = gameState[condition[2]];

        if(a === "" || b === "" || c === ""){
            continue;
        }

        if(a === b && b === c){
            winnerFound = true;
            break;
        }
    }

    if(winnerFound){

        statusText.textContent = `🏆🏆 Player ${currentPlayer} Wins!`;

        launchConfetti(); // 🎉 Fire confetti

        gameActive = false;
        return;
    }

    if(!gameState.includes("")){
        statusText.textContent = "🤝🏻🤝🏻 It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "🍉" ? "🍓" : "🍉";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function restartGame(){

    currentPlayer = "🍉";
    gameActive = true;

    gameState = ["","","","","","","","",""];

    statusText.textContent = "Player 🍉's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartGame);