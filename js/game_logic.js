import renderBoard, { renderScore, animateSlide } from "./game_render.js"
import transformBoard, { applyLeftMoveLogic, transformMergedPositions } from "./handle_movement.js"
import { GRID_SIZE, BEST_SCORE_KEY } from "./constants.js"

let gameBoard = []
let bestScore = parseInt(localStorage.getItem(BEST_SCORE_KEY)) || 0;
let actualScore = 0

// Show/hide game over modal
function showGameOverModal(show, score = 0) {
    const modal = document.querySelector('.game-over-container');
    const finalScoreElement = document.querySelector('.final-score');
    
    if (modal) {
        if (show) {
            if (finalScoreElement) {
                finalScoreElement.textContent = score.toLocaleString('en-US');
            }
            modal.style.display = 'flex';
        } else {
            modal.style.display = 'none';
        }
    }
}

// Export for use in event_handler.js
export { showGameOverModal }

function initializeEmptyBoard()
{
    for (let row = 0; row < GRID_SIZE; row++)
    {
        gameBoard[row] = []

        for (let col = 0; col < GRID_SIZE; col++)
        {
            gameBoard[row][col] = 0 // Set empty cell
        }
    }
}

// Returns a list of empty cells
// Output example: [[0(row), 0(col)],[0, 1],[2, 1]]
function getEmptyCells()
{
    let emptyCells = []

    for (let row = 0; row < GRID_SIZE; row++)
    {
        for (let col = 0; col < GRID_SIZE; col++)
        {
            if (gameBoard[row][col] == 0)
            {
                emptyCells.push([row, col])
            }
        }
    }
    return emptyCells
}

function addRandomTile()
{
    const emptyCells = getEmptyCells()

    // Choose randomly an empty cell
    if (emptyCells.length === 0) return null

    const cell = emptyCells[Math.floor(Math.random() * emptyCells.length)]
    const row = cell[0]
    const col = cell[1]

    const newTileValue = Math.random() < 0.9 ? 2 : 4

    gameBoard[row][col] = newTileValue
    
    return [row, col] // Return position of new tile
}

function updateScore(score)
{
    actualScore += score
    if (actualScore > bestScore)
    {
        bestScore = actualScore
        localStorage.setItem(BEST_SCORE_KEY, (bestScore));
    }
    renderScore(actualScore, bestScore)
}

// Check if the game is over (no empty cells and no possible merges)
function checkGameOver()
{
    // If there are empty cells, game is not over
    if (getEmptyCells().length > 0) return false

    // Check for possible horizontal merges
    for (let row = 0; row < GRID_SIZE; row++)
    {
        for (let col = 0; col < GRID_SIZE - 1; col++)
        {
            if (gameBoard[row][col] === gameBoard[row][col + 1])
            {
                return false // Can merge horizontally
            }
        }
    }

    // Check for possible vertical merges
    for (let row = 0; row < GRID_SIZE - 1; row++)
    {
        for (let col = 0; col < GRID_SIZE; col++)
        {
            if (gameBoard[row][col] === gameBoard[row + 1][col])
            {
                return false // Can merge vertically
            }
        }
    }

    // No moves available - game over
    return true
}

let isAnimating = false;

export function handleMove(direction) {
    // Prevent moves during animation
    if (isAnimating) return false;

    // Save old board for animation
    const oldBoard = gameBoard.map(row => [...row]);

    // Prepare the matrix for LEFT movement
    const manipulatedBoard = transformBoard(gameBoard, direction, false);

    // Execute the Core Left Logic
    const result = applyLeftMoveLogic(manipulatedBoard);
    
    if (result.moved) {
        isAnimating = true;
        
        // Reverse the manipulation to restore the original orientation
        gameBoard = transformBoard(result.newBoard, direction, true);
        
        // Transform merged positions back to original orientation
        const mergedPositions = transformMergedPositions(result.mergedPositions, direction);
        
        // Add new tile to board (but don't render yet)
        const newTilePos = addRandomTile();
        updateScore(result.scoreGained);
        
        // Animate slide from old board to new board (pass direction)
        animateSlide(oldBoard, gameBoard, newTilePos, mergedPositions, direction, () => {
            // Check for game over after animation
            if (checkGameOver()) {
                console.log("GAME OVER - No moves left!");
                showGameOverModal(true, actualScore);
            }
            isAnimating = false;
        });
    }
    return ;
}

updateScore(actualScore);
initializeEmptyBoard()
renderBoard(gameBoard)

console.log("Starting 2048 game initialization...")

export function initGame() {
    actualScore = 0
    updateScore(actualScore);
    initializeEmptyBoard()
    
    // Hide game over modal when starting new game
    showGameOverModal(false);
    
    // Start with an empty board, then add two starting tiles and render
    const firstTilePos = addRandomTile()
    renderBoard(gameBoard, firstTilePos, [])
    
    // Small delay for second tile animation
    setTimeout(() => {
        const secondTilePos = addRandomTile()
        renderBoard(gameBoard, secondTilePos, [])
    }, 150)
}


console.log("Initialization complete.")