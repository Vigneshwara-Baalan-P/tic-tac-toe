// Tic Tac Toe Game Logic

const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restartBtn');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDrawEl = document.getElementById('scoreDraw');

const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

let gameState = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;

let scores = { X: 0, O: 0, draw: 0 };

function handleCellClick(e) {
  const index = parseInt(e.target.getAttribute('data-index'));

  if (gameState[index] !== '' || !gameActive) {
    return;
  }

  placeMark(index, currentPlayer);
  checkResult();
}

function placeMark(index, player) {
  gameState[index] = player;
  const cell = cells[index];
  cell.textContent = player;
  cell.classList.add(player.toLowerCase());
}

function swapPlayer() {
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkResult() {
  let roundWon = false;
  let winningCombo = [];

  for (const combo of WINNING_COMBOS) {
    const [a, b, c] = combo;
    if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
      roundWon = true;
      winningCombo = combo;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;
    highlightWinningCells(winningCombo);
    updateScore(currentPlayer);
    return;
  }

  if (!gameState.includes('')) {
    statusText.textContent = "It's a draw!";
    gameActive = false;
    updateScore('draw');
    return;
  }

  swapPlayer();
}

function highlightWinningCells(combo) {
  combo.forEach(index => {
    cells[index].classList.add('win');
  });
}

function updateScore(result) {
  if (result === 'draw') {
    scores.draw++;
    scoreDrawEl.textContent = scores.draw;
  } else {
    scores[result]++;
    if (result === 'X') {
      scoreXEl.textContent = scores.X;
    } else {
      scoreOEl.textContent = scores.O;
    }
  }
}

function restartGame() {
  gameState = ['', '', '', '', '', '', '', '', ''];
  currentPlayer = 'X';
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s turn`;

  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('x', 'o', 'win');
  });
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
