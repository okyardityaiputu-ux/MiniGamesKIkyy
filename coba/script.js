// --- Particles Background Logic ---
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 40;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        const size = Math.random() * 8 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = `rgba(255,255,255,${Math.random() * 0.4 + 0.1})`;
        particle.style.borderRadius = '50%';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.boxShadow = `0 0 ${size * 2}px rgba(255,255,255,0.5)`;
        
        container.appendChild(particle);
        animateParticle(particle);
    }
}

function animateParticle(particle) {
    let speedX = (Math.random() - 0.5) * 1;
    let speedY = (Math.random() - 0.5) * 1 - 0.5; // slight upward drift
    let x = parseFloat(particle.style.left);
    let y = parseFloat(particle.style.top);
    
    function move() {
        x += speedX * 0.1;
        y += speedY * 0.1;
        
        if (y < -5) y = 100;
        if (y > 105) y = 0;
        if (x < -5) x = 100;
        if (x > 105) x = 0;
        
        particle.style.left = x + 'vw';
        particle.style.top = y + 'vh';
        requestAnimationFrame(move);
    }
    move();
}

createParticles();

// --- Navigation Logic ---
const navButtons = document.querySelectorAll('.nav-btn');
const gameSections = document.querySelectorAll('.game-section');

navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        navButtons.forEach(b => b.classList.remove('active'));
        gameSections.forEach(s => s.classList.remove('active'));
        
        // Add active class
        btn.classList.add('active');
        document.getElementById(btn.dataset.target).classList.add('active');
        
        // Reset specific game states if needed to prevent running inactive games
        if(btn.dataset.target === 'tictactoe') initTicTacToe();
        if(btn.dataset.target !== 'snake') isSnakeActive = false; // pause snake when changing tab
    });
});

// --- Tic Tac Toe ---
const cells = document.querySelectorAll('.ttt-cell');
const tttStatusText = document.querySelector('#ttt-status');
const tttResetBtn = document.querySelector('#ttt-reset');
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let tttActive = true;

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
];

function initTicTacToe() {
    cells.forEach(cell => {
        cell.innerText = '';
        cell.classList.remove('x', 'o');
        cell.addEventListener('click', handleCellClick, { once: true });
    });
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    tttActive = true;
    tttStatusText.innerText = 'Giliran X';
}

function handleCellClick(e) {
    const cell = e.target;
    const index = cell.getAttribute('data-index');

    if (board[index] !== '' || !tttActive) return;

    board[index] = currentPlayer;
    cell.innerText = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());

    checkWinner();
}

function checkWinner() {
    let roundWon = false;
    for (let i = 0; i < winConditions.length; i++) {
        const [a, b, c] = winConditions[i];
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        tttStatusText.innerText = `Pemain ${currentPlayer} Menang! 🎉`;
        tttActive = false;
        return;
    }

    if (!board.includes('')) {
        tttStatusText.innerText = 'Permainan Seri! 🤝';
        tttActive = false;
        return;
    }

    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    tttStatusText.innerText = `Giliran ${currentPlayer}`;
    
    // Add event listeners back to empty cells
    cells.forEach((cell, i) => {
        if(board[i] === '' && tttActive) {
            cell.addEventListener('click', handleCellClick, { once: true });
        }
    });
}

tttResetBtn.addEventListener('click', initTicTacToe);
initTicTacToe();

// --- Rock Paper Scissors ---
const rpsBtns = document.querySelectorAll('.rps-btn');
const rpsStatus = document.getElementById('rps-status');
const playerSpan = document.querySelector('.player span');
const botSpan = document.querySelector('.bot span');
const scoreVal = document.getElementById('rps-score-val');
const rpsReset = document.getElementById('rps-reset');

const choices = ['batu', 'gunting', 'kertas'];
const emojis = { batu: '🪨', gunting: '✂️', kertas: '📄' };
let score = 0;

rpsBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const playerChoice = btn.dataset.choice;
        const botChoice = choices[Math.floor(Math.random() * choices.length)];
        
        // Remove and re-add animation for immediate feedback
        playerSpan.style.animation = 'none';
        botSpan.style.animation = 'none';
        void playerSpan.offsetWidth; // trigger reflow
        void botSpan.offsetWidth;
        playerSpan.style.animation = 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        botSpan.style.animation = 'popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

        playerSpan.innerText = emojis[playerChoice];
        botSpan.innerText = emojis[botChoice];

        if (playerChoice === botChoice) {
            rpsStatus.innerText = 'Seri! 🤝';
        } else if (
            (playerChoice === 'batu' && botChoice === 'gunting') ||
            (playerChoice === 'gunting' && botChoice === 'kertas') ||
            (playerChoice === 'kertas' && botChoice === 'batu')
        ) {
            rpsStatus.innerText = 'Kamu Menang! 🏆';
            score++;
        } else {
            rpsStatus.innerText = 'Bot Menang! 💔';
            score--;
        }
        
        scoreVal.innerText = score;
    });
});

rpsReset.addEventListener('click', () => {
    score = 0;
    scoreVal.innerText = score;
    rpsStatus.innerText = 'Pilih Senjatamu!';
    playerSpan.innerText = '❔';
    botSpan.innerText = '❔';
});


// --- Snake Game ---
const canvas = document.getElementById('snake-canvas');
const ctx = canvas.getContext('2d');
const startBtn = document.getElementById('snake-start');
const sScoreEl = document.getElementById('snake-score-val');
const sHScoreEl = document.getElementById('snake-hscore-val');
const sStatus = document.getElementById('snake-status');

const gridSize = 20;
let tileCount = canvas.width / gridSize;

let snake = [];
let food = {};
let dx = 0;
let dy = 0;
let sScore = 0;
let highScore = 0;
let snakeGameLoop;
let isSnakeActive = false;

function initSnakeGame() {
    snake = [
        { x: 10, y: 10 }
    ];
    dx = 0;
    dy = 0; // Starts stationary 
    sScore = 0;
    sScoreEl.innerText = sScore;
    placeFood();
    sStatus.innerText = 'Arahkan untuk mulai!';
    startBtn.innerText = 'Restart';
    
    if (snakeGameLoop) clearInterval(snakeGameLoop);
    isSnakeActive = true;
    snakeGameLoop = setInterval(updateSnake, 120); // Speed
}

function updateSnake() {
    if(!isSnakeActive) return;
    
    // Only move if direction is set
    if(dx === 0 && dy === 0) {
        drawSnakeGame();
        return;
    }
    
    sStatus.innerText = 'Bermain... 🔥';

    const head = { x: snake[0].x + dx, y: snake[0].y + dy };
    
    // check bounds (Wall Collision)
    if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount || checkCollision(head)) {
        gameOverSnake();
        return;
    }
    
    snake.unshift(head); // Add new head
    
    // check food
    if (head.x === food.x && head.y === food.y) {
        sScore += 10;
        sScoreEl.innerText = sScore;
        placeFood();
    } else {
        snake.pop(); // Remove tail if no food eaten
    }
    
    drawSnakeGame();
}

function checkCollision(head) {
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) return true;
    }
    return false;
}

function drawSnakeGame() {
    // Clear background
    ctx.fillStyle = '#1e1e2f';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw food
    ctx.fillStyle = '#ff2e63';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff2e63';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 1, gridSize - 1);
    ctx.shadowBlur = 0; // Reset
    
    // Draw snake
    snake.forEach((segment, index) => {
        ctx.fillStyle = index === 0 ? '#08d9d6' : '#fff';
        ctx.shadowBlur = index === 0 ? 15 : 0;
        ctx.shadowColor = '#08d9d6';
        
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 1, gridSize - 1);
    });
    ctx.shadowBlur = 0;
}

function placeFood() {
    food = {
        x: Math.floor(Math.random() * tileCount),
        y: Math.floor(Math.random() * tileCount)
    };
    // Re-place if on top of snake
    if (checkCollision(food) || (snake[0] && food.x === snake[0].x && food.y === snake[0].y)) {
        placeFood();
    }
}

function gameOverSnake() {
    isSnakeActive = false;
    clearInterval(snakeGameLoop);
    sStatus.innerText = 'Game Over! 💥';
    
    if (sScore > highScore) {
        highScore = sScore;
        sHScoreEl.innerText = highScore;
    }
}

// Controls
document.addEventListener('keydown', (e) => {
    // Only intercept arrow keys if snake tab is active
    if(!document.getElementById('snake').classList.contains('active')) return;
    if(!isSnakeActive) return;
    
    if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) e.preventDefault();
    
    switch (e.key) {
        case 'ArrowUp': if (dy !== 1) { dx = 0; dy = -1; } break;
        case 'ArrowDown': if (dy !== -1) { dx = 0; dy = 1; } break;
        case 'ArrowLeft': if (dx !== 1) { dx = -1; dy = 0; } break;
        case 'ArrowRight': if (dx !== -1) { dx = 1; dy = 0; } break;
    }
});

// Touch/Click Controls
const arrows = {
    'up': {x: 0, y: -1, disY: 1},
    'down': {x: 0, y: 1, disY: -1},
    'left': {x: -1, y: 0, disX: 1},
    'right': {x: 1, y: 0, disX: -1}
};

for (const [id, dir] of Object.entries(arrows)) {
    document.getElementById(id).addEventListener('click', () => {
        if(!isSnakeActive) return;
        if(dir.x !== 0 && dx !== dir.disX) { dx = dir.x; dy = dir.y; }
        if(dir.y !== 0 && dy !== dir.disY) { dx = dir.x; dy = dir.y; }
    });
}

startBtn.addEventListener('click', initSnakeGame);
drawSnakeGame(); // initial clear empty board
