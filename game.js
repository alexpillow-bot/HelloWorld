'use strict';

const WINNING_COMBOS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const state = {
  board: Array(9).fill(null),
  currentPlayer: 'X',
  gameOver: false,
  scores: { X: 0, O: 0, draw: 0 },
};

const cells = document.querySelectorAll('.cell');
const statusEl = document.getElementById('status');
const scoreX = document.getElementById('score-x');
const scoreO = document.getElementById('score-o');
const scoreDraw = document.getElementById('score-draw');
const restartBtn = document.getElementById('restart-btn');
const resetScoresBtn = document.getElementById('reset-scores-btn');

function render() {
  state.board.forEach((val, i) => {
    const cell = cells[i];
    cell.textContent = val ?? '';
    cell.className = 'cell' + (val ? ` ${val.toLowerCase()}` : '');
    cell.disabled = val !== null || state.gameOver;
  });

  scoreX.textContent = state.scores.X;
  scoreO.textContent = state.scores.O;
  scoreDraw.textContent = state.scores.draw;
}

function setStatus(text, cls = '') {
  statusEl.textContent = text;
  statusEl.className = `status ${cls}`.trim();
}

function checkWinner() {
  for (const [a, b, c] of WINNING_COMBOS) {
    if (
      state.board[a] &&
      state.board[a] === state.board[b] &&
      state.board[a] === state.board[c]
    ) {
      return { winner: state.board[a], combo: [a, b, c] };
    }
  }
  if (state.board.every(Boolean)) return { winner: null, combo: null };
  return null;
}

function handleCellClick(e) {
  const index = Number(e.currentTarget.dataset.index);
  if (state.board[index] || state.gameOver) return;

  state.board[index] = state.currentPlayer;
  render();

  const result = checkWinner();
  if (result !== null) {
    state.gameOver = true;
    if (result.winner) {
      state.scores[result.winner]++;
      result.combo.forEach(i => cells[i].classList.add('winning'));
      setStatus(`Player ${result.winner} wins!`, 'win');
    } else {
      state.scores.draw++;
      setStatus("It's a draw!", 'draw');
    }
    render();
    return;
  }

  state.currentPlayer = state.currentPlayer === 'X' ? 'O' : 'X';
  setStatus(
    `Player ${state.currentPlayer}'s turn`,
    state.currentPlayer === 'X' ? 'x-turn' : 'o-turn'
  );
  cells.forEach(c => {
    if (!c.textContent) c.disabled = false;
  });
}

function restartGame() {
  state.board.fill(null);
  state.currentPlayer = 'X';
  state.gameOver = false;
  setStatus("Player X's turn", 'x-turn');
  render();
}

function resetScores() {
  state.scores = { X: 0, O: 0, draw: 0 };
  restartGame();
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
resetScoresBtn.addEventListener('click', resetScores);

// Initial render
setStatus("Player X's turn", 'x-turn');
render();
