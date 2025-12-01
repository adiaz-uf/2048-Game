import { LEFT, RIGHT, DOWN, SLIDE_DURATION } from "./constants.js"

function createTileElement(gameContainer, value, row, col, isNew = false, isMerged = false, isGhost = false) {
        const tile = document.createElement('div');

        // Assign base class
        tile.classList.add('tile');
        
        if (isGhost) {
            tile.classList.add('tile-ghost');
        }

        // Use 0-based index for position calc
        tile.style.setProperty('--tile-row', row);
        tile.style.setProperty('--tile-col', col);

        if (value !== 0) {
            // Assign value-specific class for coloring
            tile.classList.add(`tile-${value}`);
            tile.textContent = value;
            
            // Add animation classes
            if (isNew) {
                tile.classList.add('tile-new');
            }
            if (isMerged) {
                tile.classList.add('tile-merged');
            }
        } else {
            // If the value is 0: render as empty placeholder cell
            tile.classList.add('tile-empty');
            tile.textContent = '';
        }

        gameContainer.appendChild(tile);
        return tile;
}

// Render empty grid background cells
function renderEmptyCells(gameContainer, size) {
    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            const emptyCell = document.createElement('div');
            emptyCell.classList.add('tile', 'tile-empty');
            emptyCell.style.setProperty('--tile-row', row);
            emptyCell.style.setProperty('--tile-col', col);
            gameContainer.appendChild(emptyCell);
        }
    }
}

// Create ghost tiles from old board, animate them to new positions, then show real board
export function animateSlide(oldBoard, newBoard, newTilePos, mergedPositions, direction, onComplete) {
    const gameContainer = document.getElementById('game-container');
    if (!gameContainer) return;

    // Clear container
    gameContainer.innerHTML = '';
    
    // Render empty cells as background
    renderEmptyCells(gameContainer, oldBoard.length);
    
    // Calculate where each tile moves to
    const movements = calculateMovements(oldBoard, newBoard, direction);
    
    // Create ghost tiles at OLD positions
    const ghostTiles = [];
    for (const move of movements) {
        const tile = createTileElement(
            gameContainer, 
            move.value, 
            move.fromRow, 
            move.fromCol, 
            false, 
            false, 
            true
        );
        ghostTiles.push({ tile, move });
    }
    
    // Force reflow to ensure initial positions are set
    gameContainer.offsetHeight;
    
    // Animate ghost tiles to NEW positions
    requestAnimationFrame(() => {
        for (const { tile, move } of ghostTiles) {
            tile.style.setProperty('--tile-row', move.toRow);
            tile.style.setProperty('--tile-col', move.toCol);
        }
    });
    
    // After animation, render the real board
    setTimeout(() => {
        renderBoard(newBoard, newTilePos, mergedPositions);
        if (onComplete) onComplete();
    }, SLIDE_DURATION);
}

// Calculate tile movements from old board to new board based on direction
function calculateMovements(oldBoard, newBoard, direction) {
    const movements = [];
    const size = oldBoard.length;
    
    const isHorizontal = (direction === LEFT || direction === RIGHT);
    const isReverse = (direction === RIGHT || direction === DOWN);
    
    if (isHorizontal) {
        // Process by rows for LEFT/RIGHT
        for (let row = 0; row < size; row++) {
            const oldTiles = [];
            const newTiles = [];
            
            for (let col = 0; col < size; col++) {
                if (oldBoard[row][col] !== 0) {
                    oldTiles.push({ value: oldBoard[row][col], pos: col });
                }
                if (newBoard[row][col] !== 0) {
                    newTiles.push({ value: newBoard[row][col], pos: col });
                }
            }
            
            // Reverse order for RIGHT movement
            if (isReverse) {
                oldTiles.reverse();
                newTiles.reverse();
            }
            
            matchTiles(oldTiles, newTiles, movements, row, true);
        }
    } else {
        // Process by columns for UP/DOWN
        for (let col = 0; col < size; col++) {
            const oldTiles = [];
            const newTiles = [];
            
            for (let row = 0; row < size; row++) {
                if (oldBoard[row][col] !== 0) {
                    oldTiles.push({ value: oldBoard[row][col], pos: row });
                }
                if (newBoard[row][col] !== 0) {
                    newTiles.push({ value: newBoard[row][col], pos: row });
                }
            }
            
            // Reverse order for DOWN movement
            if (isReverse) {
                oldTiles.reverse();
                newTiles.reverse();
            }
            
            matchTiles(oldTiles, newTiles, movements, col, false);
        }
    }
    
    return movements;
}

// Match old tiles to new positions
function matchTiles(oldTiles, newTiles, movements, fixedIndex, isRow) {
    let newIdx = 0;
    
    for (const oldTile of oldTiles) {
        if (newIdx < newTiles.length) {
            const newTile = newTiles[newIdx];
            
            if (isRow) {
                // Horizontal movement: row is fixed, col changes
                movements.push({
                    value: oldTile.value,
                    fromRow: fixedIndex,
                    fromCol: oldTile.pos,
                    toRow: fixedIndex,
                    toCol: newTile.pos
                });
            } else {
                // Vertical movement: col is fixed, row changes
                movements.push({
                    value: oldTile.value,
                    fromRow: oldTile.pos,
                    fromCol: fixedIndex,
                    toRow: newTile.pos,
                    toCol: fixedIndex
                });
            }
            
            // Check if this is a merge
            if (newTile.value === oldTile.value * 2) {
                // Next old tile also goes to same position
            } else {
                newIdx++;
            }
        }
    }
}

export default function renderBoard(board, newTilePos = null, mergedPositions = []) {
    const gameContainer = document.getElementById('game-container');
    if (!gameContainer) return;

    // Remove only ghost tiles, keep empty cells if they exist
    const ghosts = gameContainer.querySelectorAll('.tile-ghost');
    ghosts.forEach(g => g.remove());
    
    // If no empty cells, render them
    if (!gameContainer.querySelector('.tile-empty')) {
        renderEmptyCells(gameContainer, board.length);
    } else {
        // Clear non-empty, non-ghost tiles
        const valueTiles = gameContainer.querySelectorAll('.tile:not(.tile-empty):not(.tile-ghost)');
        valueTiles.forEach(t => t.remove());
    }

    // Clear and rebuild completely for clean state
    gameContainer.innerHTML = '';
    renderEmptyCells(gameContainer, board.length);

    // Then render value tiles on top
    for (let row = 0; row < board.length; row++) {
        for (let col = 0; col < board[row].length; col++) {
            const tileValue = board[row][col];
            
            if (tileValue !== 0) {
                // Check if this tile is new
                const isNew = newTilePos && newTilePos[0] === row && newTilePos[1] === col;
                
                // Check if this tile was merged
                const isMerged = mergedPositions.some(pos => pos[0] === row && pos[1] === col);
                
                createTileElement(gameContainer, tileValue, row, col, isNew, isMerged);
            }
        }
    }
}

export function renderScore(currentScore, bestScore) {
    const bestScoreElement = document.querySelector('.best-score .value')
    const currentScoreElement = document.querySelector('.current-score .value')

    if (currentScoreElement) {
        // Update the text content of the current score element
        currentScoreElement.textContent = currentScore.toLocaleString('en-US'); 
    } else {
        console.error(`Error: Could not find element with selector ${'current-score .value'}`);
    }

    if (bestScoreElement) {
        // Update the text content of the best score element
        bestScoreElement.textContent = bestScore.toLocaleString('en-US');
    } else {
        console.error(`Error: Could not find element with selector ${'best-score .value'}`);
    }
}