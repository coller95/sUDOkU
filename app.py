from flask import Flask, render_template, request, jsonify
import random
import copy

app = Flask(__name__)

# Sudoku puzzle generator and solver

def generate_sudoku():
    base = 3
    side = base * base
    
    def pattern(r, c): return (base*(r % base)+r//base+c) % side
    def shuffle(s): return random.sample(s, len(s))
    rBase = range(base)
    rows = [g*base + r for g in shuffle(rBase) for r in shuffle(rBase)]
    cols = [g*base + c for g in shuffle(rBase) for c in shuffle(rBase)]
    nums = shuffle(range(1, base*base+1))
    board = [[nums[pattern(r, c)] for c in cols] for r in rows]
    squares = side*side
    empties = random.randint(40, 50)
    for p in random.sample(range(squares), empties):
        board[p//side][p % side] = 0
    return board

def check_solution(board):
    for row in board:
        if sorted(row) != list(range(1, 10)):
            return False
    for col in zip(*board):
        if sorted(col) != list(range(1, 10)):
            return False
    for i in range(3):
        for j in range(3):
            block = [board[r][c] for r in range(i*3, (i+1)*3)
                     for c in range(j*3, (j+1)*3)]
            if sorted(block) != list(range(1, 10)):
                return False
    return True

@app.route('/')
def index():
    board = generate_sudoku()
    return render_template('index.html', board=board)

@app.route('/check', methods=['POST'])
def check():
    data = request.get_json()
    board = data.get('board')
    if check_solution(board):
        return jsonify({'result': 'correct'})
    else:
        return jsonify({'result': 'incorrect'})

@app.route('/new')
def new_game():
    board = generate_sudoku()
    return jsonify({'board': board})

if __name__ == '__main__':
    app.run(debug=True)
