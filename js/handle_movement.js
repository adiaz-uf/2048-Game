import { GRID_SIZE, RIGHT, UP, DOWN } from "./constants.js"

function reverse(board) {
    return board.map(row => [...row].reverse());
}

function transpose(board) {
    const newBoard = [];
    for (let c = 0; c < GRID_SIZE; c++) {
        newBoard[c] = [];
        for (let r = 0; r < GRID_SIZE; r++) {
            newBoard[c][r] = board[r][c];
        }
    }
    return newBoard;
}

// Transform merged positions back to original orientation
export function transformMergedPositions(positions, direction) {
    return positions.map(pos => {
        let [row, col] = pos;
        
        if (direction === UP) {
            return [col, row];
        } else if (direction === DOWN) {
            col = GRID_SIZE - 1 - col;
            return [col, row];
        } else if (direction === RIGHT) {
            return [row, GRID_SIZE - 1 - col];
        }
        
        return [row, col]; // LEFT - no change
    });
}

export default function transformBoard(gameBoard, direction, reverseTransform) {
    let resultBoard = gameBoard;
    
    if (!reverseTransform) {
        // Forward transformation (Preparing for LEFT move)
        if (direction === UP) {
            return transpose(resultBoard);
        } else if (direction === DOWN) {
            resultBoard = transpose(resultBoard);
            return reverse(resultBoard);
        } else if (direction === RIGHT) {
            return reverse(resultBoard);
        }
        
        return resultBoard;

    } else {
        // Reverse transformation (Restoring board to original state)
        if (direction === UP) {
            return transpose(resultBoard);
        } else if (direction === DOWN) {
            resultBoard = reverse(resultBoard);
            return transpose(resultBoard);
        } else if (direction === RIGHT) {
            return reverse(resultBoard);
        }

        return resultBoard;
    }
}

// Compress non-zero tiles to the left of a row
function slide(row) {
    // Filter out zero values
    const nonZero = row.filter(val => val !== 0);

    // Zeros needed to fill the end
    const zerosNeeded = GRID_SIZE - nonZero.length;

    const zeros = Array(zerosNeeded).fill(0);

    // Concatenate non-zero tiles with zeros
    return nonZero.concat(zeros);
}

// Merge adjacent equal tiles & updates score
function mergeRow(row, rowIndex, mergedPositions) {
    let scoreGained = 0

    for (let i = 0; i < GRID_SIZE - 1; i++)
    {
        if (row[i] !== 0 && row[i] == row[i + 1])
        {
            row[i] += row[i]
            scoreGained += row[i];
            
            // Track merged position (will be transformed back later)
            mergedPositions.push([rowIndex, i]);

            row[i + 1] = 0; // Set next tile to 0
            i++; // skip next element
        }
    }

    const newRow = slide(row)
    return { mergedRow: newRow, score: scoreGained}
}

export function applyLeftMoveLogic(manipulatedBoard) {
    let totalScore = 0;
    let boardChanged = false;
    let mergedPositions = [];

    const boardBeforeMove = JSON.parse(JSON.stringify(manipulatedBoard));

    const newBoard = [];

    for (let r = 0; r < GRID_SIZE; r++) 
    {
        let row = slide(manipulatedBoard[r]); 

        const mergeResult = mergeRow(row, r, mergedPositions); 
        
        totalScore += mergeResult.score;

        newBoard.push(mergeResult.mergedRow);
    }

    // Compare the final processed board with the state before the move
    const boardAfterMoveString = JSON.stringify(newBoard);
    const boardBeforeMoveString = JSON.stringify(boardBeforeMove);

    if (boardAfterMoveString !== boardBeforeMoveString) {
        boardChanged = true;
    }

    return { 
        newBoard: newBoard, 
        moved: boardChanged, 
        scoreGained: totalScore,
        mergedPositions: mergedPositions
    };
}
