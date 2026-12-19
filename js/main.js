import { initGame, updateGame } from './game.js';
import { handleKeyPress } from './moose.js';

export let gameLoopInterval;
document.addEventListener('DOMContentLoaded', () => {
    initGame();
    setInterval(updateGame, 50);
    document.addEventListener('keydown', handleKeyPress);
});

window.addEventListener('resize', initGame);

