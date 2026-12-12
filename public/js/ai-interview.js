// ===============================================
// InterviewAI
// Main Interview Controller
// ===============================================

// -----------------------------
// Elements
// -----------------------------

const roleText = document.getElementById("selectedRole");
const questionTitle = document.getElementById("questionTitle");
const answerBox = document.getElementById("answer");

const progressFill = document.getElementById("progressFill");
const currentQuestion = document.getElementById("currentQuestion");
const totalQuestions = document.getElementById("totalQuestions");

const submitBtn = document.getElementById("submitBtn");
const micBtn = document.getElementById("micBtn");
const timerText = document.getElementById("timer");
const endInterviewBtn = document.getElementById("endInterview");

const aiStatus = document.getElementById("aiStatus");
const camera = document.getElementById("camera");

// -----------------------------------
// Variables
// -----------------------------------

let questions = [];
let current = 0;
let answers = [];
let totalScore = 0;

let seconds = 60;
let timer;

// ===============================================
// Load Questions
// ===============================================

window.onload = function () {

    const role =
        localStorage.getItem("selectedRole") ||
        "Frontend Developer";

    const experience =
        localStorage.getItem("selectedExperience") ||
        "Fresher";

    roleText.innerHTML = role;

    if (
        questionBank[role] &&
        questionBank[role][experience]
    ) {

        questions =
            [...questionBank[role][experience]];

    } else {

        questions =
            [...questionBank["Frontend Developer"]["Fresher"]];

    }

    shuffleQuestions();

    questions = questions.slice(0, 10);

    totalQuestions.innerHTML = questions.length;

    loadQuestion();

    startCamera();

};

// ===============================================
// Shuffle Questions
// ===============================================

function shuffleQuestions() {

    questions.sort(() => Math.random() - 0.5);

}

// ===============================================
// Load Question
// ===============================================

function loadQuestion() {

    clearInterval(timer);

    seconds = 60;

    timerText.innerHTML = seconds;

    answerBox.value = "";

    questionTitle.innerHTML = questions[current];

    currentQuestion.innerHTML = current + 1;

    progressFill.style.width =
        ((current + 1) / questions.length) * 100 + "%";

    speakQuestion(questions[current]);

    startTimer();

}

// ===============================================
// Timer
// ===============================================

function startTimer() {

    timer = setInterval(() => {

        seconds--;

        timerText.innerHTML = seconds;

        if (seconds <= 0) {

            nextQuestion();

        }

    }, 1000);

}

// ===============================================
// Speak Question
// ===============================================

function speakQuestion(text) {

    if (!window.speechSynthesis) return;

    speechSynthesis.cancel();

    aiStatus.innerHTML = "🤖 AI Speaking...";

    const speech =
        new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";

    speech.rate = 1;

    speech.pitch = 1;

    speech.onend = () => {

        aiStatus.innerHTML = "🎤 Listening";

    };

    speechSynthesis.speak(speech);

}

// ===============================================
// Evaluate Answer
// ===============================================

function calculateMarks(answer) {

    if (answer.trim() === "") {

        return 0;

    }

    const words =
        answer.trim().split(/\s+/).length;

    if (words <= 3) return 2;

    if (words <= 8) return 4;

    if (words <= 15) return 6;

    if (words <= 25) return 8;

    return 10;

}

// ===============================================
// Submit
// ===============================================

submitBtn.onclick = function () {

    nextQuestion();

};

// ===============================================
// Next Question
// ===============================================

function nextQuestion() {

    clearInterval(timer);

    const ans = answerBox.value;

    const marks = calculateMarks(ans);

    totalScore += marks;

    answers.push({

        question: questions[current],

        answer: ans,

        score: marks

    });

    current++;

    if (current >= questions.length) {

        finishInterview();

        return;

    }

    loadQuestion();

}

// ===============================================
// Finish Interview
// ===============================================

function finishInterview() {

    let finalScore =
        Math.round(
            (totalScore / (questions.length * 10)) * 100
        );

    localStorage.setItem("score", finalScore);

    localStorage.setItem(
        "answers",
        JSON.stringify(answers)
    );

    window.location.href = "result.html";

}

// ===============================================
// Microphone
// ===============================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {

    const recognition =
        new SpeechRecognition();

    recognition.lang = "en-US";

    recognition.continuous = false;

    recognition.interimResults = false;

    recognition.onresult = function (event) {

        answerBox.value =
            event.results[0][0].transcript;

    };

    micBtn.onclick = function () {

        aiStatus.innerHTML = "🎤 Listening...";

        recognition.start();

    };

}

// ===============================================
// Webcam
// ===============================================

function startCamera() {

    if (!navigator.mediaDevices) return;

    navigator.mediaDevices
        .getUserMedia({
            video: true,
            audio: false
        })
        .then(stream => {

            camera.srcObject = stream;

        })
        .catch(() => {

            console.log("Camera Permission Denied");

        });

}

// ===============================================
// End Interview
// ===============================================

endInterviewBtn.onclick = function () {

    if (confirm("End Interview?")) {

        clearInterval(timer);

        window.location.href = "interview.html";

    }

};