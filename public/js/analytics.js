// ===========================================
// ANALYTICS.JS (PART 1)
// ===========================================

import { auth, db } from "./firebase.js";

import {
    collection,
    getDocs,
    orderBy,
    query
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ===========================================
// DOM
// ===========================================

const totalInterview = document.getElementById("totalInterview");
const avgScore = document.getElementById("avgScore");
const bestScore = document.getElementById("bestScore");
const streak = document.getElementById("streak");

// Arrays for Charts

let reports = [];

let labels = [];

let scores = [];

// ===========================================
// AUTH
// ===========================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";

        return;

    }

    await loadAnalytics(user.uid);

});

// ===========================================
// LOAD FIRESTORE
// ===========================================

async function loadAnalytics(uid) {

    try {

        const q = query(

            collection(
                db,
                "users",
                uid,
                "reports"
            ),

            orderBy("createdAt", "asc")

        );

        const snapshot = await getDocs(q);

        reports = [];

        snapshot.forEach(doc => {

            reports.push(doc.data());

        });

        calculateStatistics(reports);

    }

    catch (error) {

        console.log(error);

        calculateStatistics([]);

    }

}

// ===========================================
// CALCULATE
// ===========================================

function calculateStatistics(data) {

    let total = data.length;

    let highest = 0;

    let sum = 0;

    labels = [];

    scores = [];

    data.forEach((report, index) => {

        const score = report.score || 0;

        sum += score;

        if (score > highest)
            highest = score;

        labels.push("Interview " + (index + 1));

        scores.push(score);

    });

    totalInterview.innerHTML = total;

    avgScore.innerHTML =

        total
            ? Math.round(sum / total) + "%"
            : "0%";

    bestScore.innerHTML = highest + "%";

    streak.innerHTML = total + " 🔥";

    createScoreChart(labels, scores);

    createSkillChart(data);

}
// ===========================================
// ANALYTICS.JS (PART 2)
// ===========================================

// ===========================================
// LINE CHART
// ===========================================

function createScoreChart(labels, data) {

    const canvas = document.getElementById("scoreChart");

    if (!canvas) return;

    if (window.scoreChartInstance) {
        window.scoreChartInstance.destroy();
    }

    window.scoreChartInstance = new Chart(canvas, {

        type: "line",

        data: {

            labels: labels,

            datasets: [{

                label: "Interview Score",

                data: data,

                borderColor: "#16c784",

                backgroundColor: "rgba(22,199,132,.2)",

                fill: true,

                tension: .4,

                borderWidth: 3,

                pointRadius: 5,

                pointHoverRadius: 7

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    labels: {

                        color: "#ffffff"

                    }

                }

            },

            scales: {

                x: {

                    ticks: {

                        color: "#ffffff"

                    }

                },

                y: {

                    min: 0,

                    max: 100,

                    ticks: {

                        color: "#ffffff"

                    }

                }

            }

        }

    });

}

// ===========================================
// DOUGHNUT CHART
// ===========================================

function createSkillChart(reports) {

    const canvas = document.getElementById("skillChart");

    if (!canvas) return;

    let communication = 0;
    let technical = 0;
    let confidence = 0;
    let problemSolving = 0;

    reports.forEach(report => {

        communication += report.communication || 0;
        technical += report.technical || 0;
        confidence += report.confidence || 0;
        problemSolving += report.problemSolving || 0;

    });

    const total = reports.length || 1;

    if (window.skillChartInstance) {
        window.skillChartInstance.destroy();
    }

    window.skillChartInstance = new Chart(canvas, {

        type: "doughnut",

        data: {

            labels: [

                "Communication",

                "Technical",

                "Confidence",

                "Problem Solving"

            ],

            datasets: [{

                data: [

                    Math.round(communication / total),

                    Math.round(technical / total),

                    Math.round(confidence / total),

                    Math.round(problemSolving / total)

                ],

                backgroundColor: [

                    "#16c784",

                    "#3b82f6",

                    "#f59e0b",

                    "#ef4444"

                ],

                borderWidth: 2

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    position: "bottom",

                    labels: {

                        color: "#ffffff"

                    }

                }

            }

        }

    });

}

// ===========================================
// CARD ANIMATION
// ===========================================

const cards = document.querySelectorAll(".stat-card,.chart-card");

cards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = ".7s";

        card.style.opacity = "1";

        card.style.transform = "translateY(0px)";

    }, 200 + index * 150);

});

// ===========================================
// EMPTY STATE
// ===========================================

if (reports.length === 0) {

    console.log("No interview reports available yet.");

}

// ===========================================
// PAGE LOADED
// ===========================================

console.log("Analytics Loaded Successfully");