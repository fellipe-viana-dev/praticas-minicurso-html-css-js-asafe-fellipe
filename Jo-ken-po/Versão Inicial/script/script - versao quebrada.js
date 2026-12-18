console.log("Hello World")

let janken = ["Pedra", "Papel", "Tesoura"];
let player1 = 2
let player2 = 1

/*
// Deu ruim nessa lógica, acaba dando linhas demais e pensei num mais prático.
function clampOverflow(val, max, min, overflowSwap) {
    if (val > max)
        return overflowSwap ? min : max;
    if (val < min)
        return overflowSwap ? max : min;
    return val;
}

function decideGame() {
    if (player1 == player2) // Empate
    return 0;
    // Inimigo ganha (o dele ser igual ao meu + 1)
    if (player2 == clampOverflow(player1 + 1, 2, 0, true)) // Inimigo ganha 
    return 1;
    if (player2 == clampOverflow(player1 + 2, 2, 0, true)) // Inimigo perde
    return 2;
    
    return -1; //Se chegou aqui tem algo de errado com os dados.
}
*/

let resultGame = decideGame();

if (resultGame == 0)
    console.log("EMPATE! joguem denovo!");
else if (resultGame == 1)
    console.log("VOCÊ PERDEU! Vitória da CPU!");
else if (resultGame == 2)
    console.log("VOCÊ GANHOU! Vitória da usuário!");
else 
    console.log("Dados inválidos... joguem denovo!")