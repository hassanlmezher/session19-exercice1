let userName = '';
let level = 0;
let gameSequence = [];
let userSequence = [];
let isPlaying = false;
let isAnimating = false;
let timeoutIds = [];

const sounds = {
    0: 'green.mp3',
    1: 'red.mp3',
    2: 'yellow.mp3',
    3: 'blue.mp3',
    wrong: 'wrong.mp3'
};

const usernameDisplay = document.getElementById('username-display');
const levelDisplay = document.getElementById('level');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const messageElement = document.getElementById('message');
const blocks = document.querySelectorAll('.block');

function clearAllTimeouts() {
    timeoutIds.forEach(id => clearTimeout(id));
    timeoutIds = [];
}

function init() {
    userName = prompt('Please enter your username:') || 'Player';
    usernameDisplay.textContent = `Player: ${userName}`;
    
    startBtn.addEventListener('click', startGame);
    restartBtn.addEventListener('click', restartGame);
    
    blocks.forEach(block => {
        block.addEventListener('click', handleBlockClick);
    });
}

function startGame() {
    clearAllTimeouts();
    level = 1;
    gameSequence = [];
    userSequence = [];
    isPlaying = true;
    isAnimating = true;
    
    levelDisplay.textContent = level;
    startBtn.classList.add('hidden');
    restartBtn.classList.add('hidden');
    messageElement.classList.add('hidden');
    
    blocks.forEach(block => block.classList.remove('lit'));
    
    gameSequence = [Math.floor(Math.random() * 4)];
    showNewBlock(gameSequence[0]);
}

function nextLevel() {
    clearAllTimeouts();
    userSequence = [];
    isAnimating = true;
    levelDisplay.textContent = level;
    
    let newBlock;
    do {
        newBlock = Math.floor(Math.random() * 4);
    } while (newBlock === gameSequence[gameSequence.length - 1]);
    
    gameSequence.push(newBlock);
    showNewBlock(newBlock);
}

function showNewBlock(blockIndex) {
    const block = blocks[blockIndex];
    
    block.classList.remove('lit');
    
    block.classList.add('lit');
    playSound(blockIndex);
    
    const id = setTimeout(() => {
        block.classList.remove('lit');
        isAnimating = false;
    }, 600);
    timeoutIds.push(id);
}

function playSound(index) {
    try {
        const sound = new Audio(sounds[index]);
        sound.play().catch(e => console.error("Sound error:", e));
    } catch (e) {
        console.error("Sound error:", e);
    }
}

function handleBlockClick(e) {
    if (!isPlaying || isAnimating) return;
    
    const blockIndex = parseInt(e.target.getAttribute('data-color'));
    userSequence.push(blockIndex);
    
    e.target.classList.add('lit');
    playSound(blockIndex);
    
    const id = setTimeout(() => {
        e.target.classList.remove('lit');
        checkSequence();
    }, 300);
    timeoutIds.push(id);
}

function checkSequence() {
    for (let i = 0; i < userSequence.length; i++) {
        if (userSequence[i] !== gameSequence[i]) {
            gameOver();
            return;
        }
    }
    
    if (userSequence.length === gameSequence.length) {
        levelComplete();
    }
}

function levelComplete() {
    isAnimating = true;
    showMessage('Level Complete!', 'success');
    
    const id = setTimeout(() => {
        level++;
        nextLevel();
    }, 1500);
    timeoutIds.push(id);
}

function gameOver() {
    isPlaying = false;
    isAnimating = true;
    playSound('wrong');
    showMessage('Game Over!', 'failure');
    restartBtn.classList.remove('hidden');
}

function restartGame() {
    clearAllTimeouts();
    level = 0;
    gameSequence = [];
    userSequence = [];
    isPlaying = false;
    isAnimating = false;
    messageElement.classList.add('hidden');
    blocks.forEach(block => block.classList.remove('lit'));
    startGame();
}

function showMessage(text, type) {
    messageElement.textContent = text;
    messageElement.className = 'message ' + type;
    messageElement.classList.remove('hidden');
    
    const id = setTimeout(() => {
        messageElement.classList.add('hidden');
    }, 1500);
    timeoutIds.push(id);
}

window.onload = init;