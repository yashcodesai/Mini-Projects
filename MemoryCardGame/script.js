const gameContainer = document.querySelector(".memory-game");
const movesCounter = document.getElementById("moves");
const statusText = document.getElementById("status");

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let moves = 0;
let matchedPairs = 0;

// Emojis for cards
const icons = ["🍎","🍌","🍇","🍓","🍍","🥝","🍒","🥥"];
const cardIcons = [...icons, ...icons]; // duplicate for pairs

// Shuffle cards
cardIcons.sort(() => 0.5 - Math.random());

// Create cards
cardIcons.forEach(icon => {
  const card = document.createElement("div");
  card.classList.add("memory-card");
  card.innerHTML = `
    <div class="front-face">${icon}</div>
    <div class="back-face">❓</div>
  `;
  gameContainer.appendChild(card);
});

// Game logic
function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flip");

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  moves++;
  movesCounter.textContent = `Moves: ${moves}`;
  checkForMatch();
}

function checkForMatch() {
  let isMatch = firstCard.innerHTML === secondCard.innerHTML;

  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);

  matchedPairs++;
  resetBoard();

  if (matchedPairs === icons.length) {
    statusText.textContent = "🎉 You Win!";
  }
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

// Add click events to all cards
document.querySelectorAll(".memory-card").forEach(card => 
  card.addEventListener("click", flipCard)
);