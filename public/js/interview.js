// =============================
// Elements
// =============================

const resumeInput = document.getElementById("resume");

const uploadTitle = document.getElementById("uploadTitle");
const uploadText = document.getElementById("uploadText");
const uploadError = document.getElementById("uploadError");

const progressArea = document.getElementById("progressArea");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const analysisCard = document.getElementById("analysisCard");
const analysisLoader = document.getElementById("analysisLoader");
const analysisResult = document.getElementById("analysisResult");

const detectedRole = document.getElementById("detectedRole");
const resumeScore = document.getElementById("resumeScore");

const skillTags = document.querySelector(".skill-tags");
const suggestions = document.querySelector(".suggestions");

const roleSelect = document.getElementById("jobRole");
const experienceSelect = document.getElementById("experience");

const startBtn = document.getElementById("startInterview");

// =============================
// Initial State
// =============================

analysisCard.style.display = "none";
analysisLoader.style.display = "none";
analysisResult.style.display = "none";

progressArea.style.display = "none";



// =============================
// Upload Resume
// =============================

resumeInput.addEventListener("change", function () {

    uploadError.innerHTML = "";

    if (!this.files.length) return;

    const file = this.files[0];

    const allowed = [

        "application/pdf",

        "application/msword",

        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",

        "image/jpeg",

        "image/png"

    ];

    if (!allowed.includes(file.type)) {

        uploadError.innerHTML =
            "❌ Please upload PDF, DOC, DOCX, JPG or PNG.";

        this.value = "";

        return;
    }

    if (file.size > 5 * 1024 * 1024) {

        uploadError.innerHTML =
            "❌ File size must be below 5 MB.";

        this.value = "";

        return;
    }

    uploadTitle.innerHTML = "✅ Resume Uploaded";

    uploadText.innerHTML = file.name;

    progressArea.style.display = "block";

    progressFill.style.width = "0%";

    progressText.innerHTML = "0%";

    let progress = 0;

    const upload = setInterval(() => {

        progress += 4;

        progressFill.style.width = progress + "%";

        progressText.innerHTML = progress + "%";

        if (progress >= 100) {

            clearInterval(upload);

            progressFill.style.width = "100%";

            progressText.innerHTML = "Upload Complete";

            analyzeResume(file);

        }

    }, 60);

});

// =============================
// Resume Analysis
// =============================

function analyzeResume(file) {

    analysisCard.style.display = "block";

    analysisLoader.style.display = "flex";

    analysisResult.style.display = "none";

    const extension =
        file.name.split(".").pop().toLowerCase();

    const loaderText =
        document.getElementById("loaderText");

    if (extension == "jpg" ||
        extension == "jpeg" ||
        extension == "png") {

        loaderText.innerHTML =
            "🖼️ Scanning resume image...";

    } else {

        loaderText.innerHTML =
            "📄 Reading resume document...";

    }

    setTimeout(() => {

        analysisLoader.style.display = "none";

        analysisResult.style.display = "block";

        fillAnalysis(file);

    }, 2500);

}

// =============================
// Fake AI Analysis
// =============================

function fillAnalysis(file) {

    let role = "Frontend Developer";

    let score = 82;

    let skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Firebase",
        "Git"
    ];

    let tips = [
        "Strong HTML & CSS",
        "Good JavaScript",
        "Practice React Hooks",
        "Improve API Integration"
    ];

    const name = file.name.toLowerCase();

    if (name.includes("java")) {

        role = "Java Developer";

        score = 80;

        skills = [
            "Java",
            "OOP",
            "MySQL",
            "Spring Boot",
            "Git"
        ];

        tips = [
            "Revise Collections",
            "Practice JDBC",
            "Learn Spring Security"
        ];

    }

    if (name.includes("python")) {

        role = "Python Developer";

        score = 81;

        skills = [
            "Python",
            "Flask",
            "Django",
            "SQL"
        ];

        tips = [
            "Practice APIs",
            "Learn Docker",
            "Improve Django"
        ];

    }

    detectedRole.innerHTML = role;

    resumeScore.innerHTML = score + "%";

    roleSelect.value = role;

    experienceSelect.value = "Fresher";

    skillTags.innerHTML = "";

    skills.forEach(skill => {

        skillTags.innerHTML +=
            `<span>${skill}</span>`;

    });

    suggestions.innerHTML = "";

    tips.forEach(tip => {

        suggestions.innerHTML +=
            `<li>✔ ${tip}</li>`;

    });

    

}

// =============================
// Start Interview
// =============================

startBtn.addEventListener("click", () => {

    const selectedRole = document.getElementById("jobRole").value;

    localStorage.setItem("selectedRole", selectedRole);

    window.location.href="loading.html";
});