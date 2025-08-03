const board = document.getElementById('board');
const status = document.getElementById('status');
const xScoreEl = document.getElementById('x-score');
const oScoreEl = document.getElementById('o-score');
const drawScoreEl = document.getElementById('draw-score');

let currentPlayer = 'X';
let cells = Array(9).fill(null);
let gameOver = false;

let xScore = 0;
let oScore = 0;
let drawScore = 0;


for (let i = 0; i < 9; i++) {
  const cell = document.createElement('div');
  cell.classList.add('cell');
  cell.dataset.index = i;
  cell.addEventListener('click', handleClick);
  board.appendChild(cell);
}

function handleClick(e) {
  const index = e.target.dataset.index;

  if (cells[index] || gameOver) return;

  cells[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if (checkWin()) {
    status.textContent = `Congratulations! ${currentPlayer} wins!`;
    status.className = 'win';
    updateScore(currentPlayer);
    gameOver = true;
  } else if (cells.every(cell => cell)) {
    status.textContent = " It's a draw!";
    status.className = 'draw';
    updateScore('draw');
    gameOver = true;
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    status.textContent = `Turn: ${currentPlayer}`;
    status.className = '';
  }
}

function checkWin() {
  const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  return winPatterns.some(pattern => {
    const [a,b,c] = pattern;
    return cells[a] && cells[a] === cells[b] && cells[a] === cells[c];
  });
}

function resetGame() {
  cells = Array(9).fill(null);
  currentPlayer = 'X';
  gameOver = false;
  status.textContent = `Turn: ${currentPlayer}`;
  status.className = '';
  document.querySelectorAll('.cell').forEach(cell => cell.textContent = '');
}

function updateScore(result) {
  if (result === 'X') {
    xScore++;
    xScoreEl.textContent = xScore;
  } else if (result === 'O') {
    oScore++;
    oScoreEl.textContent = oScore;
  } else {
    drawScore++;
    drawScoreEl.textContent = drawScore;
  }
}


status.textContent = `Turn: ${currentPlayer}`;

