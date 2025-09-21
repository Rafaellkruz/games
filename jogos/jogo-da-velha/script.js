// --- Elementos do DOM ---
const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const statusText = document.getElementById('statusText');
const restartButton = document.getElementById('restartButton');
const scoreXElement = document.querySelector('[data-score="x"]');
const scoreOElement = document.querySelector('[data-score="o"]');
const scoreDrawElement = document.querySelector('[data-score="draw"]');

// --- Variáveis do Jogo ---
const X_CLASS = 'x';
const O_CLASS = 'o';
let isOTurn = false; // Começa com X
const WINNING_COMBINATIONS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontais
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Verticais
    [0, 4, 8], [2, 4, 6]  // Diagonais
];

// --- Placar ---
let score = {
    x: 0,
    o: 0,
    draw: 0
};

// --- Início do Jogo ---
startGame();

restartButton.addEventListener('click', startGame);

function startGame() {
    isOTurn = false;
    cells.forEach(cell => {
        // Limpa o tabuleiro visualmente e remove os listeners antigos
        cell.classList.remove(X_CLASS);
        cell.classList.remove(O_CLASS);
        cell.removeEventListener('click', handleClick);
        // Adiciona o listener apenas uma vez para cada célula
        cell.addEventListener('click', handleClick, { once: true });
    });
    board.classList.remove('game-over');
    setStatusMessage(`É a vez do Jogador ${isOTurn ? "O" : "X"}`);
    restartButton.classList.add('hidden');
}

function handleClick(e) {
    const cell = e.target;
    const currentClass = isOTurn ? O_CLASS : X_CLASS;
    
    // 1. Marcar a célula
    placeMark(cell, currentClass);

    // 2. Verificar por vitória
    if (checkWin(currentClass)) {
        endGame(false); // false indica que não foi empate
        return;
    }

    // 3. Verificar por empate
    if (isDraw()) {
        endGame(true); // true indica que foi empate
        return;
    }

    // 4. Mudar o turno
    swapTurns();
    setStatusMessage(`É a vez do Jogador ${isOTurn ? "O" : "X"}`);
}

function placeMark(cell, currentClass) {
    cell.classList.add(currentClass);
}

function swapTurns() {
    isOTurn = !isOTurn;
}

function setStatusMessage(message) {
    statusText.innerText = message;
}

function checkWin(currentClass) {
    // .some() verifica se PELO MENOS UMA combinação é vencedora
    return WINNING_COMBINATIONS.some(combination => {
        // .every() verifica se TODAS as células da combinação contêm a classe do jogador atual
        return combination.every(index => {
            return cells[index].classList.contains(currentClass);
        });
    });
}

function isDraw() {
    // Se todas as células estiverem preenchidas (com X ou O), é um empate
    return [...cells].every(cell => {
        return cell.classList.contains(X_CLASS) || cell.classList.contains(O_CLASS);
    });
}

function endGame(draw) {
    if (draw) {
        setStatusMessage('Deu velha! (Empate)');
        score.draw++;
        updateScoreboard();
    } else {
        const winner = isOTurn ? "O" : "X";
        setStatusMessage(`Jogador ${winner} venceu!`);
        score[winner.toLowerCase()]++;
        updateScoreboard();
    }
    board.classList.add('game-over'); // Adiciona classe para desabilitar cliques via CSS
    restartButton.classList.remove('hidden');
}

function updateScoreboard() {
    scoreXElement.innerText = score.x;
    scoreOElement.innerText = score.o;
    scoreDrawElement.innerText = score.draw;
}