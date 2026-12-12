// ===========================================
// REPORT.JS (PART 1)
// ===========================================

// DOM Elements
const reportText = document.getElementById("reportText");

const overallScore = document.getElementById("overallScore");

const progressCircle = document.getElementById("progressCircle");

const commBar = document.getElementById("commBar");
const techBar = document.getElementById("techBar");
const confBar = document.getElementById("confBar");
const problemBar = document.getElementById("problemBar");

const commScore = document.getElementById("commScore");
const techScore = document.getElementById("techScore");
const confScore = document.getElementById("confScore");
const problemScore = document.getElementById("problemScore");

const badge = document.getElementById("badge");

const dashboardBtn = document.getElementById("dashboardBtn");
const restartBtn = document.getElementById("restartBtn");
const downloadBtn = document.getElementById("downloadBtn");

// ===========================================
// LOAD REPORT
// ===========================================

let report = localStorage.getItem("interviewReport");

if (!report) {

    report = `

Overall Score: 80/100

Communication:
8/10

Technical Knowledge:
8/10

Confidence:
8/10

Problem Solving:
8/10

Strengths:
- Good communication
- Logical thinking
- Positive attitude

Weaknesses:
- Need more technical depth

Suggestions:
- Practice coding
- Build projects
- Continue mock interviews

Summary:
Good overall performance.

`;

}

reportText.textContent = report;

// ===========================================
// EXTRACT SCORE
// ===========================================

let score = 80;

const scoreMatch =
report.match(/Overall Score:\s*(\d+)/i);

if (scoreMatch) {

    score = parseInt(scoreMatch[1]);

}

// ===========================================
// ANIMATE SCORE
// ===========================================

let current = 0;

const scoreAnimation = setInterval(() => {

    current++;

    overallScore.innerHTML = current;

    if (current >= score) {

        clearInterval(scoreAnimation);

    }

}, 20);

// ===========================================
// CIRCLE PROGRESS
// ===========================================

const radius = 75;

const circumference = 2 * Math.PI * radius;

progressCircle.style.strokeDasharray = circumference;

progressCircle.style.strokeDashoffset = circumference;

setTimeout(() => {

    const offset =
        circumference - (score / 100) * circumference;

    progressCircle.style.strokeDashoffset = offset;

}, 400);

// ===========================================
// CALCULATE SUB SCORES
// ===========================================

const communication =
Math.min(score + 5, 100);

const technical =
Math.max(score - 5, 60);

const confidence =
Math.min(score + 8, 100);

const problemSolving =
Math.max(score - 8, 60);

// ===========================================
// UPDATE BARS
// ===========================================

setTimeout(() => {

    commBar.style.width =
        communication + "%";

    techBar.style.width =
        technical + "%";

    confBar.style.width =
        confidence + "%";

    problemBar.style.width =
        problemSolving + "%";

}, 600);

commScore.innerHTML =
communication + "%";

techScore.innerHTML =
technical + "%";

confScore.innerHTML =
confidence + "%";

problemScore.innerHTML =
problemSolving + "%";

// ===========================================
// BADGE
// ===========================================

if (score >= 90) {

    badge.innerHTML = "🥇 Expert";

}

else if (score >= 80) {

    badge.innerHTML = "🥈 Advanced";

}

else if (score >= 70) {

    badge.innerHTML = "🥉 Intermediate";

}

else {

    badge.innerHTML = "🌱 Beginner";

}

// ===========================================
// FADE ANIMATION
// ===========================================

const cards = document.querySelectorAll(

".card,.badge-card,.report-box"

);

cards.forEach((card, index) => {

    card.style.opacity = 0;

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = ".7s";

        card.style.opacity = 1;

        card.style.transform = "translateY(0px)";

    }, 200 + index * 150);

});

const hero = document.querySelector(".hero");

hero.style.opacity = 0;

hero.style.transform = "translateY(-30px)";

setTimeout(() => {

    hero.style.transition = ".8s";

    hero.style.opacity = 1;

    hero.style.transform = "translateY(0px)";

}, 150);
// ===========================================
// REPORT.JS (PART 2)
// ===========================================

// ===========================================
// GREETING
// ===========================================

const hour = new Date().getHours();

let greeting = "Hello";

if(hour < 12){

    greeting = "Good Morning";

}
else if(hour < 18){

    greeting = "Good Afternoon";

}
else{

    greeting = "Good Evening";

}

console.log(greeting);

// ===========================================
// CONFETTI
// ===========================================

if(score >= 85){

    setTimeout(()=>{

        if(typeof confetti !== "undefined"){

            confetti({

                particleCount:180,

                spread:90,

                origin:{
                    y:0.6
                }

            });

        }

    },1000);

}

// ===========================================
// DOWNLOAD PDF
// ===========================================

downloadBtn.addEventListener("click",()=>{

    const element=document.querySelector(".container");

    const options={

        margin:0.5,

        filename:"Interview_Report.pdf",

        image:{
            type:"jpeg",
            quality:1
        },

        html2canvas:{
            scale:2
        },

        jsPDF:{
            unit:"in",
            format:"a4",
            orientation:"portrait"
        }

    };

    html2pdf()

    .set(options)

    .from(element)

    .save();

});

// ===========================================
// DASHBOARD BUTTON
// ===========================================

dashboardBtn.addEventListener("click",()=>{

    window.location.href="dashboard.html";

});

// ===========================================
// RESTART INTERVIEW
// ===========================================

restartBtn.addEventListener("click",()=>{

    localStorage.removeItem("interviewReport");

    localStorage.removeItem("interviewScore");

    window.location.href="interview-room.html";

});

// ===========================================
// OPTIONAL ANALYTICS BUTTON
// ===========================================

const analyticsBtn=document.getElementById("analyticsBtn");

if(analyticsBtn){

    analyticsBtn.addEventListener("click",()=>{

        window.location.href="analytics.html";

    });

}

// ===========================================
// SAVE LAST SCORE
// ===========================================

localStorage.setItem("lastInterviewScore",score);

// ===========================================
// REPORT LOADED
// ===========================================

console.log("Interview Report Loaded Successfully");

// ===========================================
// SMALL ENTRY ANIMATION
// ===========================================

document.body.style.opacity="0";

window.addEventListener("load",()=>{

    document.body.style.transition="opacity .6s ease";

    document.body.style.opacity="1";

});