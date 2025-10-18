// Get all necessary DOM elements
const scoreDisplay = document.getElementById('score-display');
const moles = document.querySelectorAll('.mole');
const gameOverMessage = document.getElementById('game-over-message');
const restartBtn = document.getElementById('restart-btn');

// --- Game State Variables ---
let score = 0;
let gameInterval;
let activeMole = null;
const winningScore = 5;

// --- Core Functions ---

/**
 * Starts or restarts the game.
 */
function startGame() {
    // 1. Reset game variables
    score = 0;
    scoreDisplay.textContent = `Score: ${score}`;
    gameOverMessage.classList.add('hidden');

    // 2. Clear any previous game loop to prevent bugs
    if (gameInterval) {
        clearInterval(gameInterval);
    }

    // 3. Ensure no mole is active at the start
    if (activeMole) {
        activeMole.classList.remove('active');
        activeMole = null;
    }

    // 4. Start the game loop, highlighting a mole every second
    gameInterval = setInterval(highlightRandomMole, 1000);
}

/**
 * Highlights a random mole.
 */
function highlightRandomMole() {
    // Deactivate the currently active mole, if there is one
    if (activeMole) {
        activeMole.classList.remove('active');
    }

    // Select a new random mole to be the active one
    const randomIndex = Math.floor(Math.random() * moles.length);
    activeMole = moles[randomIndex];
    activeMole.classList.add('active');
}

/**
 * Handles the logic when a user clicks on a mole.
 * @param {MouseEvent} event - The click event from the event listener.
 */
function handleMoleClick(event) {
    // Only proceed if the clicked mole is the active one and the game is not won yet
    if (event.target === activeMole && score < winningScore) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
        
        // Deactivate the mole immediately to prevent multiple clicks
        activeMole.classList.remove('active');
        activeMole = null;

        // Check if the player has won
        if (score === winningScore) {
            endGame();
        }
    }
}

/**
 * Ends the game when the winning score is reached.
 */
function endGame() {
    // Stop the moles from appearing
    clearInterval(gameInterval);
    gameInterval = null;

    // Deactivate any final mole
    if (activeMole) {
        activeMole.classList.remove('active');
        activeMole = null;
    }

    // Display the "You win!" message and the restart button
    gameOverMessage.classList.remove('hidden');
}

// --- Event Listeners ---

// Add a click listener to each mole
moles.forEach(mole => mole.addEventListener('click', handleMoleClick));

// Add a click listener to the restart button
restartBtn.addEventListener('click', startGame);

// --- Initial Game Start ---
// Kick off the game when the script loads
startGame();