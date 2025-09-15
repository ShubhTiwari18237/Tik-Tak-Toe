// Tic-Tac-Toe (OX) game logic
const cells = Array.from(document.querySelectorAll('.cell'));
const turnEl = document.getElementById('turn');
const messageEl = document.getElementById('message');
const restartBtn = document.getElementById('restart');
const resetScoresBtn = document.getElementById('resetScores');
const scoreXEl = document.getElementById('scoreX');
const scoreOEl = document.getElementById('scoreO');
const scoreDEl = document.getElementById('scoreD');

let board; // array of 'X','O' or null
let currentPlayer;
let running;
let scores = { X: 0, O: 0, D: 0 };

// win combos (indexes)
const WIN_COMBOS = [
  [0,1,2],[3,4,5],[6,7,8], // rows
  [0,3,6],[1,4,7],[2,5,8], // cols
  [0,4,8],[2,4,6]          // diagonals
];

function initGame(){
  board = Array(9).fill(null);
  currentPlayer = 'X';
  running = true;
  turnEl.textContent = currentPlayer;
  messageEl.textContent = "Make your move";
  cells.forEach(c => {
    c.textContent = '';
    c.className = 'cell';
    c.disabled = false;
    c.classList.remove('disabled','win','x','o');
  });
}

function handleCellClick(e){
  const idx = Number(e.currentTarget.dataset.index);
  if (!running) return;
  if (board[idx]) return; // already taken
  placeMark(e.currentTarget, idx, currentPlayer);
  const winCombo = checkWin(board, currentPlayer);
  if (winCombo) {
    endRound(currentPlayer, winCombo);
    return;
  }
  if (board.every(Boolean)){
    endRound(null, null); // draw
    return;
  }
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  turnEl.textContent = currentPlayer;
}

function placeMark(cellEl, index, player){
  board[index] = player;
  cellEl.textContent = player;
  cellEl.classList.add(player.toLowerCase());
  cellEl.classList.add('disabled');
  // accessibility
  cellEl.setAttribute('aria-label', `Cell ${index+1} ${player}`);
}

function checkWin(boardArr, player){
  for (const combo of WIN_COMBOS){
    if (combo.every(i => boardArr[i] === player)){
      return combo; // return winning indices
    }
  }
  return null;
}

function endRound(winner, winCombo){
  running = false;
  if (winner){
    // highlight win cells
    winCombo.forEach(i => {
      const c = cells[i];
      c.classList.add('win');
    });
    messageEl.textContent = `${winner} wins! 🎉`;
    scores[winner]++;
  } else {
    messageEl.textContent = "It's a draw.";
    scores.D++;
  }
  updateScores();
  // disable remaining cells
  cells.forEach(c => { c.disabled = true; c.classList.add('disabled'); });
}

function updateScores(){
  scoreXEl.textContent = scores.X;
  scoreOEl.textContent = scores.O;
  scoreDEl.textContent = scores.D;
}

restartBtn.addEventListener('click', () => {
  initGame();
});

resetScoresBtn.addEventListener('click', () => {
  scores = { X:0, O:0, D:0 };
  updateScores();
  initGame();
});

// attach handlers
cells.forEach(c => c.addEventListener('click', handleCellClick));

// keyboard accessibility: allow Enter/Space to play when focused
cells.forEach(cell => {
  cell.tabIndex = 0;
  cell.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      cell.click();
    }
  });
});

// initialize
initGame();
updateScores();
