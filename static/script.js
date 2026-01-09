document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('sudoku-form');
    const checkBtn = document.getElementById('check-btn');
    const newBtn = document.getElementById('new-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultDiv = document.getElementById('result');
    let initialBoard = [];

    // Save initial board state
    function saveInitialBoard() {
        initialBoard = [];
        for (let i = 0; i < 9; i++) {
            let row = [];
            for (let j = 0; j < 9; j++) {
                const cell = form.elements[`cell-${i}-${j}`];
                row.push(cell.value ? parseInt(cell.value) : 0);
            }
            initialBoard.push(row);
        }
    }
    saveInitialBoard();

    // Check solution
    checkBtn.addEventListener('click', function(e) {
        e.preventDefault();
        let board = [];
        for (let i = 0; i < 9; i++) {
            let row = [];
            for (let j = 0; j < 9; j++) {
                const cell = form.elements[`cell-${i}-${j}`];
                row.push(cell.value ? parseInt(cell.value) : 0);
            }
            board.push(row);
        }
        fetch('/check', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({board: board})
        })
        .then(res => res.json())
        .then(data => {
            if (data.result === 'correct') {
                resultDiv.textContent = 'Congratulations! You solved it!';
                resultDiv.style.color = 'green';
            } else {
                resultDiv.textContent = 'Incorrect solution. Try again!';
                resultDiv.style.color = 'red';
            }
        });
    });

    // New game
    newBtn.addEventListener('click', function(e) {
        e.preventDefault();
        fetch('/new')
        .then(res => res.json())
        .then(data => {
            let board = data.board;
            for (let i = 0; i < 9; i++) {
                for (let j = 0; j < 9; j++) {
                    const cell = form.elements[`cell-${i}-${j}`];
                    cell.value = board[i][j] !== 0 ? board[i][j] : '';
                    cell.readOnly = board[i][j] !== 0;
                    cell.classList.toggle('readonly', board[i][j] !== 0);
                }
            }
            resultDiv.textContent = '';
            saveInitialBoard();
        });
    });

    // Reset board
    resetBtn.addEventListener('click', function(e) {
        e.preventDefault();
        for (let i = 0; i < 9; i++) {
            for (let j = 0; j < 9; j++) {
                const cell = form.elements[`cell-${i}-${j}`];
                if (cell.readOnly) continue;
                cell.value = initialBoard[i][j] !== 0 ? initialBoard[i][j] : '';
            }
        }
        resultDiv.textContent = '';
    });
});
