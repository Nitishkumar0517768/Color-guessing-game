// ELEMENTS
const colorText = document.querySelector("#colorDisplay");
const message = document.querySelector("#message");
const chancesText = document.querySelector("#chances");
const currentStreakBox = document.querySelector("#currentStreak");
const bestStreakBox = document.querySelector("#bestStreak");

const boxes = document.querySelectorAll(".color-box");
const newBtn = document.querySelector("#newRoundBtn");
const easyBtn = document.querySelector("#easyBtn");
const hardBtn = document.querySelector("#hardBtn");

// GAME STATE
let totalBoxes = 6;
let colors = [];
let targetColor = "";

let maxChances = 5;
let chancesLeft = 5;
let gameWon = false;

let currentStreak = 0;
let bestStreak = localStorage.getItem("bestStreak") || 0;

bestStreakBox.innerText = bestStreak;

// START GAME
startNewRound();

// FUNCTIONS

function startNewRound() {
    colors = generateColors(totalBoxes);
    targetColor = colors[Math.floor(Math.random() * colors.length)];
    colorText.innerText = targetColor.toUpperCase();

    chancesLeft = maxChances;
    gameWon = false;
    newBtn.disabled = true;

    message.innerText = "Pick a color!";
    message.style.color = "white";

    updateChances();

    boxes.forEach((box, i) => {
        if (i < totalBoxes) {
            box.style.display = "block";
            box.style.backgroundColor = colors[i];
            box.classList.remove("fade");
            box.style.pointerEvents = "auto";
        } else {
            box.style.display = "none";
        }
    });
}

function generateColors(num) {
    let arr = [];
    for (let i = 0; i < num; i++) {
        arr.push(randomColor());
    }
    return arr;
}

function randomColor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

function updateChances() {
    chancesText.innerText = `Chances Left: ${chancesLeft}`;
}

function correctGuess() {
    gameWon = true;
    newBtn.disabled = false;

    currentStreak++;
    if (currentStreak > bestStreak) {
        bestStreak = currentStreak;
        localStorage.setItem("bestStreak", bestStreak);
    }

    message.innerText = "Correct! 🎉";
    message.style.color = "#34D399";

    boxes.forEach(box => {
        box.style.backgroundColor = targetColor;
        box.style.pointerEvents = "none";
    });

    updateStreak();
}

function wrongGuess(box) {
    if (gameWon) return;

    box.classList.add("fade");
    chancesLeft--;
    updateChances();

    if (chancesLeft === 0) {
        message.innerText = "You Lost! 😢";
        message.style.color = "#FF6B6B";
        newBtn.disabled = false;

        boxes.forEach(box => {
            box.style.backgroundColor = targetColor;
            box.style.pointerEvents = "none";
        });

        currentStreak = 0;
        updateStreak();
    } else {
        message.innerText = `Try Again (${chancesLeft} left)`;
        message.style.color = "#FF6B6B";
        currentStreak = 0;
        updateStreak();
    }
}

function updateStreak() {
    currentStreakBox.innerText = currentStreak;
    bestStreakBox.innerText = bestStreak;
}

// EVENTS

boxes.forEach(box => {
    box.addEventListener("click", () => {
        if (box.style.backgroundColor === targetColor) {
            correctGuess();
        } else {
            wrongGuess(box);
        }
    });
});

newBtn.addEventListener("click", startNewRound);

easyBtn.addEventListener("click", () => {
    totalBoxes = 3;
    maxChances = 3;
    easyBtn.classList.add("selected");
    hardBtn.classList.remove("selected");
    startNewRound();
});

hardBtn.addEventListener("click", () => {
    totalBoxes = 6;
    maxChances = 5;
    hardBtn.classList.add("selected");
    easyBtn.classList.remove("selected");
    startNewRound();
});