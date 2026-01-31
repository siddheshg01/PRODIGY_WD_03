let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;

const statusText = document.getElementById("status");
const selectDiv = document.getElementById("select");
const gameDiv = document.getElementById("game");
const cells = document.querySelectorAll(".cell");

const winPatterns = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

cells.forEach(cell => {
  cell.addEventListener("click", () => handleClick(cell));
});

function chooseSymbol(symbol) {
  currentPlayer = symbol;
  gameActive = true;
  board.fill("");

  selectDiv.classList.add("hidden");
  gameDiv.classList.remove("hidden");

  statusText.innerText = `Player ${currentPlayer}'s Turn`;
}

function handleClick(cell) {
  const index = cell.getAttribute("data-index");

  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  cell.innerText = currentPlayer;

  if (checkWin()) {
    statusText.innerText = `Player ${currentPlayer} Wins 🎉`;
    gameActive = false;
    return;
  }

  if (!board.includes("")) {
    statusText.innerText = "Draw 🤝";
    gameActive = false;
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.innerText = `Player ${currentPlayer}'s Turn`;
}

function checkWin() {
  return winPatterns.some(pattern =>
    pattern.every(i => board[i] === currentPlayer)
  );
}

function resetGame() {
  board.fill("");
  cells.forEach(cell => cell.innerText = "");
  gameActive = false;

  gameDiv.classList.add("hidden");
  selectDiv.classList.remove("hidden");
}
