// ===============================
// DOM Elements
// ===============================

const role = document.getElementById("role");
const company = document.getElementById("company");
const type = document.getElementById("type");
const difficulty = document.getElementById("difficulty");

const roleText = document.getElementById("roleText");
const companyText = document.getElementById("companyText");
const typeText = document.getElementById("typeText");
const difficultyText = document.getElementById("difficultyText");

const companyLogo = document.getElementById("companyLogo");
const companyName = document.getElementById("companyName");

const startBtn = document.getElementById("startBtn");
const backBtn = document.getElementById("backBtn");

// ===============================
// Company Logos
// ===============================

const logos = {

    "Google":"https://logo.clearbit.com/google.com",

    "Microsoft":"https://logo.clearbit.com/microsoft.com",

    "Amazon":"https://logo.clearbit.com/amazon.com",

    "TCS":"https://logo.clearbit.com/tcs.com",

    "Infosys":"https://logo.clearbit.com/infosys.com",

    "Accenture":"https://logo.clearbit.com/accenture.com",

    "Wipro":"https://logo.clearbit.com/wipro.com",

    "Deloitte":"https://logo.clearbit.com/deloitte.com"

};

// ===============================
// Update Preview
// ===============================

function updatePreview(){

    roleText.textContent = role.value;

    companyText.textContent = company.value;

    typeText.textContent = type.value;

    difficultyText.textContent = difficulty.value;

    companyName.textContent = company.value;

    companyLogo.src =
        logos[company.value] ||
        "https://logo.clearbit.com/google.com";

}

// ===============================
// Events
// ===============================

role.addEventListener("change", updatePreview);

company.addEventListener("change", updatePreview);

type.addEventListener("change", updatePreview);

difficulty.addEventListener("change", updatePreview);

// ===============================
// Initial Preview
// ===============================

updatePreview();

// ===============================
// Start Interview
// ===============================

startBtn.addEventListener("click",()=>{

    localStorage.setItem("role",role.value);

    localStorage.setItem("company",company.value);

    localStorage.setItem("type",type.value);

    localStorage.setItem("difficulty",difficulty.value);

    startBtn.innerHTML =
    '<i class="fa-solid fa-spinner fa-spin"></i> Starting...';

    setTimeout(()=>{

        window.location.href="interview-room.html";

    },800);

});

// ===============================
// Dashboard Button
// ===============================

backBtn.addEventListener("click",()=>{

    window.location.href="interview.html";

});

// ===============================
// Entrance Animation
// ===============================

const card = document.querySelector(".setup-card");

card.style.opacity="0";

card.style.transform="translateY(30px)";

setTimeout(()=>{

    card.style.transition=".8s";

    card.style.opacity="1";

    card.style.transform="translateY(0)";

},200);

// ===============================
// Save Previous Selection
// ===============================

if(localStorage.getItem("role")){

    role.value = localStorage.getItem("role");

}

if(localStorage.getItem("company")){

    company.value = localStorage.getItem("company");

}

if(localStorage.getItem("type")){

    type.value = localStorage.getItem("type");

}

if(localStorage.getItem("difficulty")){

    difficulty.value = localStorage.getItem("difficulty");

}

updatePreview();

console.log("Interview Setup Loaded Successfully");