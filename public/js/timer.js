// =========================================
// TIMER MODULE
// =========================================

let timerInterval = null;
let timeLeft = 60;

// DOM Elements
const timerElement = document.getElementById("timer");

// Callbacks
let onTimeUp = null;

// -----------------------------------------
// Start Timer
// -----------------------------------------

function startTimer(callback){

    stopTimer();

    onTimeUp = callback;

    timeLeft = 60;

    updateTimerUI();

    timerInterval = setInterval(()=>{

        timeLeft--;

        updateTimerUI();

        if(timeLeft <= 0){

            stopTimer();

            if(onTimeUp){

                onTimeUp();

            }

        }

    },1000);

}

// -----------------------------------------
// Stop Timer
// -----------------------------------------

function stopTimer(){

    if(timerInterval){

        clearInterval(timerInterval);

        timerInterval = null;

    }

}

// -----------------------------------------
// Pause Timer
// -----------------------------------------

function pauseTimer(){

    clearInterval(timerInterval);

}

// -----------------------------------------
// Resume Timer
// -----------------------------------------

function resumeTimer(){

    if(timerInterval) return;

    timerInterval = setInterval(()=>{

        timeLeft--;

        updateTimerUI();

        if(timeLeft<=0){

            stopTimer();

            if(onTimeUp){

                onTimeUp();

            }

        }

    },1000);

}

// -----------------------------------------
// Reset Timer
// -----------------------------------------

function resetTimer(seconds=60){

    stopTimer();

    timeLeft = seconds;

    updateTimerUI();

}

// -----------------------------------------
// Update Timer UI
// -----------------------------------------

function updateTimerUI(){

    const min =
    Math.floor(timeLeft/60);

    const sec =
    timeLeft%60;

    timerElement.innerHTML =
    `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

}

// -----------------------------------------
// Get Remaining Time
// -----------------------------------------

function getRemainingTime(){

    return timeLeft;

}