const game = document.querySelector("#game");
const panel = document.querySelector("#panel");
const message = document.querySelector("#message");
const subMessage = document.querySelector("#subMessage");
const bestRecord = document.querySelector("#bestRecord");
const level = document.querySelector("#level");
const playerInput = document.querySelector("#player");

const MAX_BUBBLES = 10;
const BUBBLE_SIZE = 92;
const HIGH_SCORE_KEY = "bubbleReactionHighScore";

let score = 0;
let timeLeft = 60;
let speed = 1200;
let spawnTimer = null;
let clockTimer = null;

// Load saved high score from localStorage
let highScore = Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;

const colors = [
    "red",
    "darkorange",
    "hotpink",
    "#2563eb",
    "#f1f5f9",
    "blueviolet",
    "gold",
    "limegreen",
    "cyan",
    "#94a3b8"
];

// Built-in soft pop sound (works even without pop.mp3)
function playPopSound() {
    const audio = new Audio("pop.mp3");
    audio.play().catch(() => {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(520, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.08);
        } catch (e) {}
    });
}

function randomNumber(max) {
    return Math.floor(Math.random() * Math.max(1, max));
}

function getLevelName() {
    return level.selectedOptions[0].text;
}

function updateHighScoreUI() {
    document.querySelector("#highScore").textContent = highScore;
    bestRecord.textContent = `Best Score: ${highScore}`;
}

function updateHeader() {
    const name = playerInput.value.trim() || "Guest";
    document.querySelector("#playerDisplay").textContent = name;
    document.querySelector("#levelName").textContent = getLevelName();
    document.querySelector("#score").textContent = score;
    document.querySelector("#count").textContent = game.children.length;
    document.querySelector("#time").textContent = timeLeft;
    updateHighScoreUI();
}

function saveHighScoreIfBeaten() {
    if (score > highScore) {
        highScore = score;
        localStorage.setItem(HIGH_SCORE_KEY, String(highScore));
        updateHighScoreUI();
        return true;
    }
    return false;
}

function addBubble() {
    const bubble = document.createElement("button");
    const color = colors[randomNumber(colors.length)];

    bubble.className = "bubble";
    bubble.style.left = randomNumber(game.clientWidth - BUBBLE_SIZE) + "px";
    bubble.style.top = randomNumber(game.clientHeight - BUBBLE_SIZE) + "px";
    bubble.style.setProperty("--color", color);

    bubble.addEventListener("click", function () {
        playPopSound();
        score++;
        saveHighScoreIfBeaten();
        bubble.remove();
        updateHeader();
    });

    game.append(bubble);
    updateHeader();

    if (game.children.length >= MAX_BUBBLES) {
        endGame(false);
    } else {
        speed = Math.max(700, speed - 12);
        spawnTimer = setTimeout(addBubble, speed / Number(level.value));
    }
}

function tick() {
    timeLeft--;
    updateHeader();
    if (timeLeft <= 0) {
        endGame(true);
    }
}

function startGame() {
    clearTimeout(spawnTimer);
    clearInterval(clockTimer);

    score = 0;
    timeLeft = 60;
    speed = 1200;
    game.innerHTML = "";
    document.body.className = "";
    panel.classList.add("hidden");

    updateHeader();
    clockTimer = setInterval(tick, 1000);
    addBubble();
}

function endGame(won) {
    clearTimeout(spawnTimer);
    clearInterval(clockTimer);

    const isNewRecord = saveHighScoreIfBeaten();
    const name = playerInput.value.trim() || "Player";

    document.body.className = won ? "win" : "lose";
    message.textContent = won ? "You made it!" : "Game Over!";
    subMessage.textContent = `${name}, you popped ${score} bubbles on ${getLevelName()} mode.${isNewRecord ? " New Best!" : ""}`;
    game.innerHTML = "";
    panel.classList.remove("hidden");
    updateHeader();
}

document.querySelector("#start").addEventListener("click", startGame);
level.addEventListener("change", updateHeader);
playerInput.addEventListener("input", updateHeader);

// Initial render
updateHeader();