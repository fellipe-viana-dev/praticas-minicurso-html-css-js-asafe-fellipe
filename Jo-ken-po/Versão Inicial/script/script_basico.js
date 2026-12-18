let janken = ["Pedra", "Papel", "Tesoura"];

let gameState = {
    totalMatches: 0,	//Partidas configuradas
    currentMatch: 0,	//Rodadas realizadas
    playerWins: 0,	    //Vitórias do jogador
    cpuWins: 0,	        //Vitórias da CPU
    draws: 0,	        //Empates
    winsNeeded: 0,	    //Vitórias necessárias
    currentScreen: 0,	//Menu ou jogo
    gameFinished: 0,	//Indica se terminou

    reset() {
        this.totalMatches = 0;
        this.currentMatch = 0;
        this.playerWins = 0;
        this.cpuWins = 0;
        this.draws = 0;
        this.winsNeeded = 0;
        this.currentScreen = 0;
        this.gameFinished = 0;
    }
}

function getRandomIntInclusive(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


//Elementos do html que vou usar...
const menu = document.querySelector('#menu')
const menuinputElement = menu.querySelector('#matches-input');
const menutitleElement = menu.querySelector('#title');
const menustartbtn = menu.querySelector('.btn.startgamebtn');

const game = document.querySelector('#game')
const jankenbtns = game.querySelectorAll('.btn.jankenbtn');
const forfeitbtn = game.querySelector('.btn.forfeitbtn');
const announcer = game.querySelector('.announcer');
const matchdraw = game.querySelector('.matchDraw');
const matchnumber = game.querySelector('.matchnumber');
const p1Wins = game.querySelector('.matchPlayer1Wins');
const p2Wins = game.querySelector('.matchPlayer2Wins');

const announcerResetText = announcer.textContent;

menustartbtn.addEventListener('click', function () {
    //reiniciar todos dados e colocar novos...
    gameState.reset();
    gameState.currentScreen = 1;

    gameState.totalMatches = Number(menuinputElement.value);
    gameState.winsNeeded = Math.floor(gameState.totalMatches / 2) + 1; // V = (n/2) + 1

    //trocar de tela
    menu.classList.toggle("hidden", true);
    game.classList.toggle("hidden", false);

    announcer.textContent = announcerResetText;
    matchdraw.textContent = `Empates: ${gameState.draws}`;
    matchnumber.textContent = `Partida: ${gameState.currentMatch} de ${gameState.totalMatches}, Vitórias necessarias: ${gameState.winsNeeded}`;
    p1Wins.textContent = `Vitórias do jogador: ${gameState.playerWins}`;
    p2Wins.textContent = `Vitórias da CPU: ${gameState.cpuWins}`;
});

console.log(gameState);

//Na aula eu ja imaginava fazer em modulo...
//Eu fiz na minha ideia inicial, n tava conseguindo achar o modulo certo, dps de fazer e minha net voltar, pesquisei por um solução mais simples.
/*
function decideGame(p1, p2) {
    if (p1 == p2) // Empate
        return 0;
    if (p2 == p1 - 1 || p2 == p1 + 2) // Ganhei
        return 1;
    if (p1 == p2 - 1 || p1 == p2 + 2) // Perdi
        return 2;
    return -1; //Se chegou aqui tem algo de errado com os dados.
*/
function decideGame(p1, p2) {
    return (p1 - p2 + 3) % 3;
}

jankenbtns.forEach(botao => {
    botao.addEventListener('click', () => {
        // O Number() garante que o valor venha como número (0) e não texto ("0")
        let p1 = Number(botao.dataset.index);
        let p2 = getRandomIntInclusive(0, 2)
        let resultGame = decideGame(p1, p2);

        let escolhas = `Jogador: ${janken[p1]}, CPU: ${janken[p2]}.`;
        if (resultGame == 0) {
            announcer.textContent = escolhas + " EMPATE! joguem novamente.";
            gameState.draws++;
        } else if (resultGame == 1) {
            announcer.textContent = escolhas + " VOCÊ GANHOU ESSA PARTIDA!";
            gameState.playerWins++;
            gameState.currentMatch++;
        } else if (resultGame == 2) {
            announcer.textContent = escolhas + " VOCÊ PERDEU ESSA PARTIDA!";
            gameState.cpuWins++;
            gameState.currentMatch++;
        } else
            console.log("Dados inválidos... joguem denovo!");

        matchdraw.textContent = `Empates: ${gameState.draws}`;
        matchnumber.textContent = `Partida: ${gameState.currentMatch} de ${gameState.totalMatches}, Vitórias necessarias: ${gameState.winsNeeded}`;
        p1Wins.textContent = `Vitórias do jogador: ${gameState.playerWins}`;
        p2Wins.textContent = `Vitórias da CPU: ${gameState.cpuWins}`;

        if (gameState.playerWins >= gameState.winsNeeded) {
            gameFinished = 1;
            menutitleElement.textContent = `VOCÊ GANHOU! Vitória do jogador de ${gameState.playerWins} a ${gameState.cpuWins}`

            gameState.currentScreen = 0;
            menu.classList.toggle("hidden", false);
            game.classList.toggle("hidden", true);
        }
        else if (gameState.cpuWins >= gameState.winsNeeded) {
            gameFinished = 1;
            menutitleElement.textContent = `VOCÊ PERDEU! Vitória da maquina de ${gameState.cpuWins} a ${gameState.playerWins}`

            gameState.currentScreen = 0;
            menu.classList.toggle("hidden", false);
            game.classList.toggle("hidden", true);
        }
    });
});

forfeitbtn.addEventListener('click', () => {
    gameFinished = 1;
    menutitleElement.textContent = "Você desistiu da partida..."

    gameState.currentScreen = 0;
    menu.classList.toggle("hidden", false);
    game.classList.toggle("hidden", true);
});
