// ==========================================
// DASHBOARD.JS (PART 1)
// ==========================================

import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    doc,
    getDoc,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ==========================================
// DOM
// ==========================================

const username = document.getElementById("username");
const credits = document.getElementById("credits");
const completed = document.getElementById("completed");
const rating = document.getElementById("rating");
const level = document.getElementById("level");
const logout = document.getElementById("logout");

const greeting = document.getElementById("greeting");
const currentDate = document.getElementById("currentDate");

// ==========================================
// CHECK LOGIN
// ==========================================

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";

        return;

    }

    username.textContent =
        user.displayName ||
        user.email ||
        "Candidate";

    await loadDashboard(user);

});

// ==========================================
// LOAD DASHBOARD
// ==========================================

async function loadDashboard(user) {

    try {

        const userRef = doc(db, "users", user.uid);

        const snap = await getDoc(userRef);

        if (snap.exists()) {

            const data = snap.data();

            username.textContent =
                data.name ||
                user.displayName ||
                user.email;

            credits.textContent =
                data.credits ?? 10;

            completed.textContent =
                data.completed ?? 0;

            rating.textContent =
                (data.averageRating ?? 0) + " ⭐";

            level.textContent =
                data.level ?? "Beginner";

        }

        // ==========================
        // Calculate Average Rating
        // ==========================

        const reportSnap = await getDocs(

            collection(
                db,
                "users",
                user.uid,
                "reports"
            )

        );

        let total = 0;

        let count = 0;

        reportSnap.forEach(doc => {

            total += doc.data().score || 0;

            count++;

        });

        if (count > 0) {

            rating.textContent =
                Math.round(total / count) + "%";

            completed.textContent =
                count;

        }

        updateGreeting();

        updateClock();

        setInterval(updateClock, 1000);

    }

    catch (error) {

        console.error(error);

    }

}

// ==========================================
// GREETING
// ==========================================

function updateGreeting() {

    const hour = new Date().getHours();

    let text = "";

    if (hour < 12) {

        text = "🌅 Good Morning";

    }

    else if (hour < 18) {

        text = "☀️ Good Afternoon";

    }

    else {

        text = "🌙 Good Evening";

    }

    greeting.innerHTML = text;

}

// ==========================================
// CLOCK
// ==========================================

function updateClock() {

    const now = new Date();

    currentDate.innerHTML =

        now.toLocaleDateString("en-IN", {

            weekday: "long",

            day: "numeric",

            month: "long",

            year: "numeric"

        })

        +

        " • "

        +

        now.toLocaleTimeString("en-IN");

}
// ==========================================
// DASHBOARD.JS (PART 2)
// ==========================================

// ==========================================
// LOGOUT
// ==========================================

if (logout) {

    logout.addEventListener("click", async () => {

        try {

            await signOut(auth);

            window.location.href = "index.html";

        }

        catch (error) {

            console.error(error);

            alert("Unable to logout.");

        }

    });

}

// ==========================================
// COUNTER ANIMATION
// ==========================================

function animateCounter(id, endValue, suffix = "") {

    const element = document.getElementById(id);

    if (!element) return;

    let start = 0;

    const duration = 1200;

    const increment = Math.max(1, Math.ceil(endValue / 60));

    const timer = setInterval(() => {

        start += increment;

        if (start >= endValue) {

            start = endValue;

            clearInterval(timer);

        }

        element.innerHTML = start + suffix;

    }, duration / 60);

}

// ==========================================
// PROGRESS RING
// ==========================================

function animateProgressRing() {

    const circle = document.getElementById("progressRing");

    if (!circle) return;

    const radius = 54;

    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;

    const percent = 75;

    const offset = circumference - (percent / 100) * circumference;

    setTimeout(() => {

        circle.style.transition = "1s";

        circle.style.strokeDashoffset = offset;

    }, 500);

}

// ==========================================
// CARD ANIMATION
// ==========================================

const cards = document.querySelectorAll(".card,.stat-card,.dashboard-card");

cards.forEach((card, index) => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    setTimeout(() => {

        card.style.transition = ".7s ease";

        card.style.opacity = "1";

        card.style.transform = "translateY(0px)";

    }, index * 150);

});

// ==========================================
// HOVER EFFECT
// ==========================================

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-6px) scale(1.02)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px) scale(1)";

    });

});

// ==========================================
// DASHBOARD STATS
// ==========================================

setTimeout(() => {

    animateCounter("credits", parseInt(credits.textContent) || 10);

    animateCounter("completed", parseInt(completed.textContent) || 0);

}, 400);

// ==========================================
// PROGRESS RING
// ==========================================

animateProgressRing();

// ==========================================
// PAGE FADE IN
// ==========================================

document.body.style.opacity = "0";

window.addEventListener("load", () => {

    document.body.style.transition = "opacity .7s";

    document.body.style.opacity = "1";

});

// ==========================================
// NOTIFICATION
// ==========================================

setTimeout(() => {

    console.log("✅ Dashboard Loaded Successfully");

}, 500);

// ==========================================
// QUICK ACTION BUTTONS (Optional)
// ==========================================

const startInterview = document.getElementById("startInterview");

if (startInterview) {

    startInterview.addEventListener("click", () => {

        window.location.href = "interview-room.html";

    });

}

const resumeBtn = document.getElementById("resumeBtn");

if (resumeBtn) {

    resumeBtn.addEventListener("click", () => {

        window.location.href = "resume.html";

    });

}

const analyticsBtn = document.getElementById("analyticsBtn");

if (analyticsBtn) {

    analyticsBtn.addEventListener("click", () => {

        window.location.href = "analytics.html";

    });

}