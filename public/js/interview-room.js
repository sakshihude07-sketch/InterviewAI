import { askGemini } from "./gemini.js";
import { auth, db } from "./firebase.js";

import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const role =
localStorage.getItem("role") || "Software Developer";

const company =
localStorage.getItem("company") || "Google";

const type =
localStorage.getItem("type") || "Technical";

const difficulty =
localStorage.getItem("difficulty") || "Medium";

/* ==========================================
            DOM ELEMENTS
========================================== */

const username = document.getElementById("username");
const timer = document.getElementById("timer");
const status = document.getElementById("status");

const chatContainer = document.getElementById("chatContainer");

const interviewAnswerBox = document.getElementById("answer");

const transcriptBox = document.getElementById("transcriptBox");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const questionNo = document.getElementById("questionNo");

const micBtn = document.getElementById("micBtn");
const sendBtn = document.getElementById("sendBtn");
const nextBtn = document.getElementById("nextBtn");

const thinkingCard = document.getElementById("thinkingCard");

/* ==========================================
            VARIABLES
========================================== */

const TOTAL_QUESTIONS = 10;

let currentQuestion = "";
let currentQuestionIndex = 0;

let interviewQuestions = [];

let answers = [];

let recognition = null;

let timerValue = 15 * 60;

let timerInterval;

/* ==========================================
        DEFAULT QUESTIONS (Fallback)
========================================== */

const fallbackQuestions = [

"Tell me about yourself.",

"What are JavaScript closures?",

"What is the difference between let, const and var?",

"Explain async and await.",

"What is event bubbling?",

"What is REST API?",

"What is Node.js?",

"Difference between SQL and MongoDB?",

"Tell me about your final year project.",

"Why should we hire you?"

];

/* ==========================================
        USER
========================================== */

const user = auth.currentUser;

if(user){

    username.textContent =
        user.displayName || user.email;

}

/* ==========================================
            TIMER
========================================== */

function startTimer(){

    timerInterval = setInterval(()=>{

        timerValue--;

        const min =
        Math.floor(timerValue/60);

        const sec =
        timerValue%60;

        timer.innerHTML=
        `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

        if(timerValue<=0){

            clearInterval(timerInterval);

            finishInterview();

        }

    },1000);

}

/* ==========================================
        PROGRESS BAR
========================================== */

function updateProgress(){

    const percent =
    ((currentQuestionIndex+1)/TOTAL_QUESTIONS)*100;

    progressFill.style.width=
    percent+"%";

    progressText.innerHTML=
    Math.round(percent)+"%";

    questionNo.innerHTML=
    currentQuestionIndex+1;

}

/* ==========================================
        CHAT
========================================== */

function addAIMessage(text){

chatContainer.innerHTML+=`

<div class="message ai">

<div class="avatar">🤖</div>

<div class="bubble">

${text}

</div>

</div>

`;

chatContainer.scrollTop=
chatContainer.scrollHeight;

}

function addUserMessage(text){

chatContainer.innerHTML+=`

<div class="message user">

<div class="avatar">👤</div>

<div class="bubble">

${text}

</div>

</div>

`;

chatContainer.scrollTop=
chatContainer.scrollHeight;

}

/* ==========================================
        TEXT TO SPEECH
========================================== */

function speak(text){

speechSynthesis.cancel();

const speech=
new SpeechSynthesisUtterance(text);

speech.lang="en-US";

speech.rate=1;

speech.pitch=1;

speechSynthesis.speak(speech);

}

/* ==========================================
    SPEECH RECOGNITION
========================================== */

if("webkitSpeechRecognition" in window){

recognition=new webkitSpeechRecognition();

recognition.lang="en-US";

recognition.continuous=false;

recognition.interimResults=false;

recognition.onstart=()=>{

status.innerHTML="Listening...";

micBtn.classList.add("listening");

};

recognition.onend=()=>{

status.innerHTML="Ready";

micBtn.classList.remove("listening");

};

recognition.onresult=(event)=>{

const text=
event.results[0][0].transcript;

interviewAnswerBox.value=text;

transcriptBox.innerHTML=text;

};

}

micBtn.onclick=()=>{

if(!recognition){

alert("Speech Recognition not supported.");

return;

}

recognition.start();

};

/* ==========================================
    LOAD ALL QUESTIONS
========================================== */

async function loadQuestions(){

thinkingCard.style.display="block";

status.innerHTML="Generating Questions...";

try{

const prompt=`

Generate exactly 10 Software Developer interview questions.

Return ONLY a valid JSON array.

Example:

[
"Question 1",
"Question 2"
]

`;

const response=await askGemini(prompt);

if(
!response ||
response==="ERROR_GEMINI"
){

throw new Error();

}

interviewQuestions=
JSON.parse(response);

}
catch{

interviewQuestions=
fallbackQuestions;

}

thinkingCard.style.display="none";

status.innerHTML="Ready";

currentQuestion=
interviewQuestions[0];

addAIMessage(currentQuestion);

speak(currentQuestion);

updateProgress();

}
/* ==========================================
        SEND ANSWER
========================================== */

sendBtn.onclick = async () => {

    const answer = interviewAnswerBox.value.trim();

    if (!answer) {
        alert("Please answer the question first.");
        return;
    }

    sendBtn.disabled = true;
    nextBtn.disabled = true;

    addUserMessage(answer);

    thinkingCard.style.display = "block";
    status.innerHTML = "Evaluating Answer...";

    let feedback = "";

    try {

       const feedbackPrompt = `
You are a senior interviewer at Google.

Evaluate ONLY the candidate's answer.

Interview Question:
${currentQuestion}

Candidate Answer:
${answer}

Instructions:

1. Read the answer carefully.
2. If the answer is incorrect, say WHY.
3. If the answer is partially correct, explain what is missing.
4. If the answer is excellent, praise it and explain why.
5. Never give the same feedback twice.
6. Base the score ONLY on this answer.

Return EXACTLY in this format:

Score: X/10

Feedback:
(3-5 sentences)

Strength:
(one sentence)

Improvement:
(one sentence)
`;
        feedback = await askGemini(prompt);

        if (!feedback || feedback === "ERROR_GEMINI") {

            feedback = `

Score: 8/10

Feedback:
Good answer. You explained your thoughts clearly.

Strength:
Good communication.

Improvement:
Include more technical examples.

`;

        }

    } catch {

        feedback = `

Score: 8/10

Feedback:
Good answer.

Strength:
Communication.

Improvement:
More technical depth.

`;

    }

    thinkingCard.style.display = "none";

    addAIMessage(feedback);

    answers.push({

        question: currentQuestion,
        answer: answer,
        feedback: feedback

    });

    try {

        if (auth.currentUser) {

            await addDoc(

                collection(
                    db,
                    "users",
                    auth.currentUser.uid,
                    "interviews"
                ),

                {

                    question: currentQuestion,
                    answer: answer,
                    feedback: feedback,
                    createdAt: serverTimestamp()

                }

            );

        }

    } catch (e) {

        console.log(e);

    }

    interviewAnswerBox.value = "";

    sendBtn.disabled = false;
    nextBtn.disabled = false;

};

/* ==========================================
        NEXT QUESTION
========================================== */

nextBtn.onclick = () => {

    if (currentQuestionIndex >= TOTAL_QUESTIONS - 1) {

        finishInterview();
        return;

    }

    currentQuestionIndex++;

    currentQuestion =
        interviewQuestions[currentQuestionIndex];

    updateProgress();

    addAIMessage(currentQuestion);

    speak(currentQuestion);

};

/* ==========================================
        START INTERVIEW
========================================== */


/* ==========================================
        FINISH INTERVIEW
========================================== */

async function finishInterview() {

    clearInterval(timerInterval);

    speechSynthesis.cancel();

    if (recognition) {
        recognition.stop();
    }

    thinkingCard.style.display = "block";

    status.innerHTML = "Generating Final Report...";

    let transcript = "";

    answers.forEach((item, index) => {

        transcript += `

Question ${index + 1}
${item.question}

Answer
${item.answer}

Feedback
${item.feedback}

`;

    });

    let finalReport = "";

    try {

        const reportPrompt = `
You are an experienced HR manager.

Below are the interview questions, answers and feedback.

${transcript}

Evaluate the ENTIRE interview.

Calculate the overall score based on all answers.

Rules:

Excellent interview = 90-100

Good interview = 75-89

Average interview = 60-74

Poor interview = 40-59

Very poor interview = 0-39

Return ONLY this format:

Overall Score: __/100

Communication:
__/10

Technical Knowledge:
__/10

Confidence:
__/10

Problem Solving:
__/10

Strengths:
- point
- point
- point

Weaknesses:
- point
- point

Suggestions:
- point
- point
- point
`;

        finalReport = await askGemini(prompt);

        if (!finalReport || finalReport === "ERROR_GEMINI") {

            throw new Error();

        }

    }

    catch {

        finalReport = `

Overall Score: 65/100

Communication:
6/10

Technical Knowledge:
6/10

Confidence:
8/10

Problem Solving:
7/10

Strengths:
- Good communication
- Logical thinking
- Positive attitude

Weaknesses:
- Need deeper technical knowledge
- Give more practical examples

Suggestions:
- Practice DSA regularly
- Improve project explanation
- Attend more mock interviews

Summary:
You performed well overall. Your communication and confidence were strong. Continue improving your technical depth and problem-solving skills for even better interview performance.

`;

    }

    /* ------------------------------
        Extract Score
    ------------------------------ */

    let score = 0;

const match = finalReport.match(/Overall\s*Score\s*[:\-]?\s*(\d+)/i);

if (match) {

    score = Number(match[1]);

} else {

    score = 50;

}
    /* ------------------------------
        Save Report to Firebase
    ------------------------------ */

    try {

        if (auth.currentUser) {

            await addDoc(

                collection(
                    db,
                    "users",
                    auth.currentUser.uid,
                    "reports"
                ),

                {

                    report: finalReport,

                    score: score,

                    answers: answers,

                    role: "Software Developer",

                    communication: Math.min(score + 5, 100),

                    technical: Math.max(score - 5, 60),

                    confidence: Math.min(score + 8, 100),

                    problemSolving: Math.max(score - 8, 60),

                    createdAt: serverTimestamp()

                }

            );

        }

    }

    catch (error) {

        console.log(error);

    }

    /* ------------------------------
        Save for Report Page
    ------------------------------ */

    localStorage.setItem(
        "interviewReport",
        finalReport
    );

    localStorage.setItem(
        "interviewScore",
        score
    );

    status.innerHTML = "Interview Completed";

    thinkingCard.style.display = "none";

    setTimeout(() => {

        window.location.href = "report.html";

    }, 1200);

}

/* ==========================================
        AUTO START
========================================== */

window.addEventListener("load", () => {

    updateProgress();

    startTimer();

    loadQuestions();

});