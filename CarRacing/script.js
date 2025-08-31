const car = document.getElementById("car");
const road = document.getElementById("road");
const scoreText = document.getElementById("score");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let carPosition = 180;
let score = 0;
let obstacles = [];
let gameInterval;
let obstacleInterval;
let speed = 5;
let gameOver = false;

// Player car movement
document.addEventListener("keydown", e => {
  if (gameOver) return;
  if (e.key === "ArrowLeft" && carPosition > 0) {
    carPosition -= 20;
    car.style.left = carPosition + "px";
  } else if (e.key === "ArrowRight" && carPosition < 360) {
    carPosition += 20;
    car.style.left = carPosition + "px";
  }
});

// Create obstacle with image
function createObstacle() {
  const obs = document.createElement("img");
  obs.src = "obstacle.png"; // add an image for obstacle
  obs.classList.add("obstacle");
  obs.style.left = Math.floor(Math.random() * 10) * 40 + "px";
  obs.style.top = "-100px";
  obs.style.width = "40px";
  obs.style.height = "70px";
  road.appendChild(obs);
  obstacles.push(obs);
}

// Move obstacles
function moveObstacles() {
  obstacles.forEach((obs, index) => {
    let top = parseInt(obs.style.top);
    top += speed;
    obs.style.top = top + "px";

    // Collision detection
    if (
      top + 70 >= 530 &&
      parseInt(obs.style.left) === carPosition
    ) {
      endGame();
    }

    // Remove off-screen obstacles
    if (top > 600) {
      obs.remove();
      obstacles.splice(index, 1);
      score += 1;
      scoreText.textContent = "Score: " + score;

      // Increase speed every 5 points
      if (score % 5 === 0) speed += 1;
    }
  });
}

// End game
function endGame() {
  gameOver = true;
  statusText.textContent = `💥 Game Over! Final Score: ${score}`;
  clearInterval(gameInterval);
  clearInterval(obstacleInterval);
}

// Start/restart game
function startGame() {
  obstacles.forEach(obs => obs.remove());
  obstacles = [];
  score = 0;
  speed = 5;
  carPosition = 180;
  car.style.left = carPosition + "px";
  gameOver = false;
  scoreText.textContent = "Score: 0";
  statusText.textContent = "";
  
  gameInterval = setInterval(moveObstacles, 30);
  obstacleInterval = setInterval(createObstacle, 2000);
}

restartBtn.addEventListener("click", startGame);

// Initialize
startGame();