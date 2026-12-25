
// =================================
// 1. GET HTML ELEMENTS
// =================================

const choiceButtons = document.querySelectorAll(".choice-card");

const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");

const playerChoiceDisplay = document.getElementById("player-choice");
const computerChoiceDisplay = document.getElementById("computer-choice");

const resultMessage = document.getElementById("result-message");
const resetButton = document.getElementById("reset-button");

const roundNumber = document.getElementById("round-number");
const historyList = document.getElementById("history-list");
const historyCount = document.getElementById("history-count");

// =================================
// 2. GAME VARIABLES
// =================================

let playerScore = 0;
let computerScore = 0;
let round = 1;
let gameOver = false;

let history = [];

const choices = ["rock", "paper", "scissors"];

const choiceEmojis = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
};

// =================================
// 3. COMPUTER CHOICE
// =================================

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);

    return choices[randomIndex];
}

// =================================
// 4. DETERMINE ROUND WINNER
// =================================

function getWinner(player, computer) {

    if (player === computer) {
        return "draw";
    }

    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "win";
    }

    return "lose";
}

// =================================
// 5. PLAY A ROUND
// =================================

function playRound(playerChoice) {

    if (gameOver) {
        return;
    }

    const computerChoice = getComputerChoice();

    const outcome = getWinner(playerChoice, computerChoice);

    playerChoiceDisplay.textContent = choiceEmojis[playerChoice];
    computerChoiceDisplay.textContent = choiceEmojis[computerChoice];

    if (outcome === "win") {
        playerScore++;
        resultMessage.textContent = "🎉 YOU WIN THIS ROUND!";
    } else if (outcome === "lose") {
        computerScore++;
        resultMessage.textContent = "💻 COMPUTER WINS THIS ROUND!";
    } else {
        resultMessage.textContent = "🤝 IT'S A DRAW!";
    }

    updateScoreboard();

    addHistory(playerChoice, computerChoice, outcome);

    checkGameWinner();
}

// =================================
// 6. UPDATE SCOREBOARD
// =================================

function updateScoreboard() {

    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;

    roundNumber.textContent = `ROUND ${round}`;
}

// =================================
// 7. CHECK MATCH WINNER
// =================================

function checkGameWinner() {

    if (playerScore === 5) {

        resultMessage.textContent =
            "🏆 CHAMPION! YOU WON THE MATCH!";

        gameOver = true;

    } else if (computerScore === 5) {

        resultMessage.textContent =
            "💻 GAME OVER! COMPUTER WINS THE MATCH!";

        gameOver = true;

    } else {

        round++;
        updateScoreboard();

    }
}

// =================================
// 8. ADD ROUND TO HISTORY
// =================================

function addHistory(player, computer, outcome) {

    const historyItem = {
        player: player,
        computer: computer,
        outcome: outcome,
        round: round
    };

    history.unshift(historyItem);

    displayHistory();
}

// =================================
// 9. DISPLAY HISTORY
// =================================

function displayHistory() {

    historyList.innerHTML = "";

    historyCount.textContent =
        `${history.length} ROUND${history.length === 1 ? "" : "S"}`;

    if (history.length === 0) {

        historyList.innerHTML =
            '<p class="empty-history">No battles yet. Your history will appear here.</p>';

        return;
    }

    history.forEach(function(item) {

        const row = document.createElement("div");
        row.classList.add("history-item");

        const description = document.createElement("p");

        description.textContent =
            `Round ${item.round}: ${item.player} vs ${item.computer}`;

        const outcome = document.createElement("strong");

        if (item.outcome === "win") {

            outcome.textContent = "YOU WON";
            outcome.classList.add("win");

        } else if (item.outcome === "lose") {

            outcome.textContent = "YOU LOST";
            outcome.classList.add("lose");

        } else {

            outcome.textContent = "DRAW";
            outcome.classList.add("draw");

        }

        row.appendChild(description);
        row.appendChild(outcome);

        historyList.appendChild(row);

    });
}

// =================================
// 10. PLAYER CHOICE EVENTS
// =================================

choiceButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const playerChoice = button.dataset.choice;

        playRound(playerChoice);

    });

});

// =================================
// 11. RESET THE GAME
// =================================

function resetGame() {

    playerScore = 0;
    computerScore = 0;
    round = 1;
    gameOver = false;

    history = [];

    playerChoiceDisplay.textContent = "?";
    computerChoiceDisplay.textContent = "?";

    resultMessage.textContent = "Choose your weapon to start!";

    updateScoreboard();
    displayHistory();

}

resetButton.addEventListener("click", resetGame);

// =================================
// 12. START THE GAME
// =================================

updateScoreboard();
displayHistory();
