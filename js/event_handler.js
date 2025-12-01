import { handleMove, initGame } from "./game_logic.js"
import { LEFT, RIGHT, UP, DOWN } from "./constants.js"

function setupInput() {
    window.addEventListener('keydown', handleKeyPress);

    // Select ALL new game buttons (main button and modal button)
    const newGameButtons = document.querySelectorAll('.new-game-button');
    newGameButtons.forEach(button => {
        button.addEventListener('click', startNewGameHandler);
    });
}

function startNewGameHandler(event) {
    initGame(); 
}

function handleKeyPress(event) {
    let direction = null;

    // Use event.key to identify the pressed key reliably
    switch (event.key) {
        case 'ArrowUp':
            direction = UP;
            break;
        case 'ArrowDown':
            direction = DOWN;
            break;
        case 'ArrowLeft':
            direction = LEFT;
            break;
        case 'ArrowRight':
            direction = RIGHT;
            break;
        default:
            // Ignore other keys
            return; 
    }

    // Prevent default browser behaviour (scroll when press arrow key)
    event.preventDefault(); 
    
    if (direction !== null) {
        handleMove(direction); 
    }
}

document.addEventListener('DOMContentLoaded', setupInput);