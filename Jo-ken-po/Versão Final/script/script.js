
const choices = ["Pedra", "Papel", "Tesoura"];

const choiceImages = [
    "images/pedra.png",
    "images/papel.png",
    "images/tesoura.png"
];

const gameState = {
    totalMatches: 0,
    currentMatch: 0,
    playerWins: 0,
    cpuWins: 0,
    draws: 0,
    winsNeeded: 0,
    lastPlayerChoice: null,
    lastCpuChoice: null,
    roundInProgress: false,
    finished: false
};

const menuScreen = document.querySelector("#menu-screen");
const gameScreen = document.querySelector("#game-screen");
const resultScreen = document.querySelector("#result-screen");

const matchesInput = document.querySelector("#matches-input");
const startButton = document.querySelector("#start-button");
const quitButton = document.querySelector("#quit-button");
const replayButton = document.querySelector("#replay-button");
const menuButton = document.querySelector("#menu-button");
const menuError = document.querySelector("#menu-error");

const choiceButtons = document.querySelectorAll(".choice-button");
const announcer = document.querySelector("#announcer");
const roundNumber = document.querySelector("#round-number");
const playerScore = document.querySelector("#player-score");
const cpuScore = document.querySelector("#cpu-score");
const drawScore = document.querySelector("#draw-score");
const winsNeededLabel = document.querySelector("#wins-needed");
const roundProgress = document.querySelector("#round-progress");
const progressFill = document.querySelector("#progress-fill");

const playerDisplay = document.querySelector("#player-display");
const cpuDisplay = document.querySelector("#cpu-display");
const playerChoiceName = document.querySelector("#player-choice-name");
const cpuChoiceName = document.querySelector("#cpu-choice-name");

function resetGameState(totalMatches) {
    gameState.totalMatches = totalMatches;
    gameState.currentMatch = 0;
    gameState.playerWins = 0;
    gameState.cpuWins = 0;
    gameState.draws = 0;
    gameState.winsNeeded = Math.floor(totalMatches / 2) + 1;
    gameState.lastPlayerChoice = null;
    gameState.lastCpuChoice = null;
    gameState.finished = false;
    gameState.roundInProgress = false;
}

function showScreen(screenToShow) {
    menuScreen.classList.toggle("hidden", screenToShow !== "menu");
    gameScreen.classList.toggle("hidden", screenToShow !== "game");
    resultScreen.classList.toggle("hidden", screenToShow !== "result");
}

function getRandomIntInclusive(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 0 = empate, 1 = vitória do jogador, 2 = vitória da CPU.
function decideGame(player, cpu) {
    return (player - cpu + 3) % 3;
}

function updateScoreboard() {
    playerScore.textContent = gameState.playerWins;
    cpuScore.textContent = gameState.cpuWins;
    drawScore.textContent = gameState.draws;
    winsNeededLabel.textContent = gameState.winsNeeded;

    // Empates não gastam uma rodada.
    roundNumber.textContent = String(gameState.currentMatch + 1).padStart(2, "0");
    roundProgress.textContent =
        `${gameState.currentMatch} / ${gameState.totalMatches}`;

    const progress =
        (gameState.currentMatch / gameState.totalMatches) * 100;

    progressFill.style.width = `${progress}%`;
}

function showChoice(container, nameElement, choiceIndex) {
    container.replaceChildren();

    const image = document.createElement("img");
    image.src = choiceImages[choiceIndex];
    image.alt = choices[choiceIndex];

    image.onerror = () => {
        image.remove();

        const fallback = document.createElement("span");
        fallback.className = "placeholder-mark";
        fallback.textContent = choices[choiceIndex].slice(0, 1);

        container.append(fallback);
    };

    container.append(image);
    nameElement.textContent = choices[choiceIndex].toUpperCase();
}

function clearArena() {
    playerDisplay.innerHTML = '<span class="placeholder-mark">?</span>';
    cpuDisplay.innerHTML = '<span class="placeholder-mark">?</span>';

    playerChoiceName.textContent = "---";
    cpuChoiceName.textContent = "---";
}

function startGame() {
    const requestedMatches = Number(matchesInput.value);

    if (
        !Number.isInteger(requestedMatches) ||
        requestedMatches < 1 ||
        requestedMatches > 99
    ) {
        menuError.textContent = "Digite um número inteiro entre 1 e 99.";
        matchesInput.focus();
        return;
    }

    menuError.textContent = "";

    resetGameState(requestedMatches);
    clearArena();
    updateScoreboard();

    announcer.textContent = "ESCOLHA SUA JOGADA.";

    setChoiceButtonsEnabled(true);
    showScreen("game");
}

function setChoiceButtonsEnabled(enabled) {
    choiceButtons.forEach(button => {
        button.disabled = !enabled;
    });
}

function wait(milliseconds) {
    return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function playRound(playerChoice) {
    if (gameState.finished || gameState.roundInProgress) return;

    gameState.roundInProgress = true;
    setChoiceButtonsEnabled(false);

    const cpuChoice = getRandomIntInclusive(0, 2);
    const result = decideGame(playerChoice, cpuChoice);

    announcer.classList.add("countdown");

    announcer.textContent = "JO...";
    await wait(650);
    if (gameState.finished) return;

    announcer.textContent = "KEN...";
    await wait(650);
    if (gameState.finished) return;

    announcer.textContent = "PO!";
    await wait(450);
    if (gameState.finished) return;

    announcer.classList.remove("countdown");

    gameState.lastPlayerChoice = playerChoice;
    gameState.lastCpuChoice = cpuChoice;

    showChoice(playerDisplay, playerChoiceName, playerChoice);
    showChoice(cpuDisplay, cpuChoiceName, cpuChoice);

    if (result === 0) {
        gameState.draws++;
        announcer.textContent = "EMPATE! TENTE OUTRA VEZ.";
    } else {
        gameState.currentMatch++;

        if (result === 1) {
            gameState.playerWins++;
            announcer.textContent = "VOCÊ VENCEU A RODADA!";
        } else {
            gameState.cpuWins++;
            announcer.textContent = "A CPU VENCEU A RODADA.";
        }
    }

    gameState.roundInProgress = false;
    updateScoreboard();
    setChoiceButtonsEnabled(true);
    checkGameOver();
}


function checkGameOver() {
    const remainingMatches =
        gameState.totalMatches - gameState.currentMatch;

    if (gameState.playerWins >= gameState.winsNeeded) {
        finishGame("player");
    } else if (gameState.cpuWins >= gameState.winsNeeded) {
        finishGame("cpu");
    } else if (
        gameState.playerWins > gameState.cpuWins + remainingMatches
    ) {
        finishGame("player");
    } else if (
        gameState.cpuWins > gameState.playerWins + remainingMatches
    ) {
        finishGame("cpu");
    } else if (gameState.currentMatch >= gameState.totalMatches) {
        finishGame("draw");
    }
}

function finishGame(outcome) {
    gameState.roundInProgress = false;
    announcer.classList.remove("countdown");
    setChoiceButtonsEnabled(false);

    document.querySelector("#final-player-score").textContent =
        gameState.playerWins;

    document.querySelector("#final-cpu-score").textContent =
        gameState.cpuWins;

    const resultTitle = document.querySelector("#result-title");
    const resultDetail = document.querySelector("#result-detail");

    if (outcome === "player") {
        resultTitle.textContent = "YOU WIN!";
        resultDetail.textContent = "PARABÉNS! VOCÊ DOMINOU A CPU.";
    } else if (outcome === "cpu") {
        resultTitle.textContent = "YOU LOSE!";
        resultDetail.textContent = "A CPU LEVOU ESSA. TENTE DE NOVO!";
    } else if (outcome === "forfeit") {
        resultTitle.textContent = "GAME OVER";
        resultDetail.textContent = "VOCÊ ABANDONOU A PARTIDA.";
    } else {
        resultTitle.textContent = "IT'S A DRAW!";
        resultDetail.textContent = "A SÉRIE TERMINOU EMPATADA.";
    }

    showScreen("result");
}

function returnToMenu() {
    menuError.textContent = "";
    showScreen("menu");
}

startButton.addEventListener("click", startGame);

matchesInput.addEventListener("keydown", event => {
    if (event.key === "Enter") startGame();
});

choiceButtons.forEach(button => {
    button.addEventListener("click", () => {
        const playerChoice = Number(button.dataset.index);
        playRound(playerChoice);
    });
});

quitButton.addEventListener("click", () => {
    if (!gameState.finished) finishGame("forfeit");
});

replayButton.addEventListener("click", startGame);
menuButton.addEventListener("click", returnToMenu);
