// =========================================
// QUESTION LOADER
// =========================================

// Global Variables
let interviewQuestions = [];
let currentRole = "";
let currentExperience = "";

// =========================================
// Load Interview Settings
// =========================================

function loadInterviewSettings() {

    currentRole =
        localStorage.getItem("selectedRole") ||
        "Frontend Developer";

    currentExperience =
        localStorage.getItem("selectedExperience") ||
        "Fresher";
}

// =========================================
// Shuffle Questions
// =========================================

function shuffle(array) {

    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

// =========================================
// Load Questions
// =========================================

function loadQuestions() {

    loadInterviewSettings();

    // Check Role
    if (!questionBank[currentRole]) {

        currentRole = "Software Engineer";

    }

    // Check Experience
    if (!questionBank[currentRole][currentExperience]) {

        currentExperience = "Fresher";

    }

    interviewQuestions = shuffle(

        questionBank[currentRole][currentExperience]

    ).slice(0, 10);

    return interviewQuestions;
}

// =========================================
// Get Question
// =========================================

function getQuestion(index) {

    return interviewQuestions[index];

}

// =========================================
// Get Total Questions
// =========================================

function getTotalQuestions() {

    return interviewQuestions.length;

}

// =========================================
// Get Current Role
// =========================================

function getRole() {

    return currentRole;

}

// =========================================
// Get Experience
// =========================================

function getExperience() {

    return currentExperience;

}