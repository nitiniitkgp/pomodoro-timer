// =========================================
// DOM Elements
// =========================================
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');

// =========================================
// Timer State
// =========================================
const WORK_MINUTES = 25;
let timeLeft = WORK_MINUTES * 60; // Convert to total seconds
let timerInterval = null;
let isRunning = false;

// =========================================
// Core Functions
// =========================================

/**
 * Calculates minutes and seconds from total seconds remaining
 * and updates the DOM with leading zeros.
 */
function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = Math.floor(timeLeft % 60);

    // .padStart(2, '0') ensures "9" becomes "09"
    minutesDisplay.textContent = minutes.toString().padStart(2, '0');
    secondsDisplay.textContent = seconds.toString().padStart(2, '0');
}

/**
 * Starts the countdown interval.
 */
function startTimer() {
    // Prevent creating multiple intervals if Play is clicked repeatedly
    if (isRunning) return; 
    
    isRunning = true;

    timerInterval = setInterval(() => {
        timeLeft--;
        updateDisplay();

        // Handle timer completion
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            isRunning = false;
            
            // Allow the DOM to update to 00:00 before alerting
            setTimeout(() => {
                alert("Focus session complete! Time for a break.");
                resetTimer();
            }, 10);
        }
    }, 1000);
}

/**
 * Pauses the countdown without resetting the time.
 */
function pauseTimer() {
    if (!isRunning) return;
    
    clearInterval(timerInterval);
    isRunning = false;
}

/**
 * Stops the timer and resets the clock back to 25:00.
 */
function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    timeLeft = WORK_MINUTES * 60;
    updateDisplay();
}

// =========================================
// Event Listeners
// =========================================
playBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initialize the display immediately on page load
updateDisplay();