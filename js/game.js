import { drawMoose, resetMoose, moveMoose } from './moose.js';
import { drawLasers, updateLasers, resetLasers } from './laser.js';
import { resizeCanvas, checkCollision } from './utils.js';
import { gameLoopInterval } from './main.js';

let lives, score, level;
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

export function initGame() {
    resizeCanvas();
    resetGame();
}

export function updateGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    drawMoose(ctx);
    drawLasers(ctx);

    updateLasers(canvas.width);

    if (checkCollision()) {
        lives--;
        resetMoose(canvas.width, canvas.height);
        if (lives === 0) {
            alert('Game Over! Final Score: ' + score);
            resetGame();
        }
    }

    if (moveMoose('checkAdvance', canvas.width)) {
        advanceLevel();
    }

    updateDisplay();
}

function resetGame() {
    lives = 3;
    score = 0;
    level = 1;
    resetLevel();
}

function resetLevel() {
    resetMoose(canvas.width, canvas.height);
    resetLasers(level, canvas.width, canvas.height);
}

function advanceLevel() {
    score += level;
    level++;
    resetLevel();
    alert('Level ' + level + ' - Good job! Score: ' + score);
    // showLevelPopup();
}
// function advanceLevel() {
//     showLevelPopup();
// }

function showLevelPopup() {
    const popup = document.getElementById('levelPopup');
    const popupLevel = document.getElementById('popupLevel');
    const popupScore = document.getElementById('popupScore');

    popupLevel.textContent = level + 1;  // Show the next level
    popupScore.textContent = score + level;  // Show the score after advancement

    popup.style.display = 'block';

    // Pause the game
    clearInterval(gameLoopInterval);

    // Hide popup, advance level, and resume game after 5 seconds
    setTimeout(() => {
        popup.style.display = 'none';
        
        // Actually advance the level here
        score += level;
        level++;
        resetLevel();

        gameLoopInterval = setInterval(updateGame, 20);
    }, 5000);
}

function updateDisplay() {
    document.getElementById('lives').textContent = lives;
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
}