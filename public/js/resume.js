import { askGemini } from "./gemini.js";
import { auth, db } from "./firebase.js";

import {
collection,
addDoc,
serverTimestamp
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// ==============================
// DOM ELEMENTS
// ==============================

const fileInput = document.getElementById("resumeFile");
const fileName = document.getElementById("fileName");

const analyzeBtn = document.getElementById("analyzeBtn");

const loading = document.getElementById("loadingSection");
const result = document.getElementById("resultSection");

const atsScore = document.getElementById("atsScore");

const atsStat = document.getElementById("atsStat");
const matchStat = document.getElementById("matchStat");
const readyStat = document.getElementById("readyStat");
const skillCount = document.getElementById("skillCount");

const resumeSummary = document.getElementById("resumeSummary");

const strengthList = document.getElementById("strengthList");
const weaknessList = document.getElementById("weaknessList");
const skillList = document.getElementById("skillList");
const suggestionList = document.getElementById("suggestionList");

const readyFill = document.getElementById("readyFill");
const readyText = document.getElementById("readyText");

const googleMatch = document.getElementById("googleMatch");
const microsoftMatch = document.getElementById("microsoftMatch");
const amazonMatch = document.getElementById("amazonMatch");
const infosysMatch = document.getElementById("infosysMatch");

const techProgress = document.getElementById("techProgress");
const projectProgress = document.getElementById("projectProgress");
const experienceProgress = document.getElementById("experienceProgress");
const educationProgress = document.getElementById("educationProgress");

const resumeStars = document.getElementById("resumeStars");
const ratingText = document.getElementById("ratingText");

// ==============================
// FILE SELECT
// ==============================

fileInput.addEventListener("change", () => {

    if(fileInput.files.length){

        fileName.textContent = fileInput.files[0].name;

    }

});

// ==============================
// ANALYZE BUTTON
// ==============================

analyzeBtn.onclick = async () => {

    if(fileInput.files.length === 0){

        alert("Please select a resume.");

        return;

    }

    loading.classList.remove("hidden");

    result.classList.add("hidden");

    const formData = new FormData();

    formData.append("resume", fileInput.files[0]);

    const extractResponse = await fetch("/api/resume/extract",{

        method:"POST",

        body:formData

    });

    const extractData = await extractResponse.json();

    if(!extractData.success){

        loading.classList.add("hidden");

        alert("Unable to read resume.");

        return;

    }

    const jd = document.getElementById("jobDescription").value;
    // ==============================
// GEMINI PROMPT
// ==============================

const prompt = `

You are an expert ATS Resume Reviewer.

Analyze the following resume carefully.

Resume:

${extractData.text}

Job Description:

${jd || "Not Provided"}

Return ONLY valid JSON.

Do NOT use markdown.
Do NOT use code blocks.
Do NOT explain anything.

Return exactly in this format:

{
"ATS":90,
"match":85,
"summary":"",

"strengths":[
"",
"",
""
],

"weaknesses":[
"",
"",
""
],

"missingSkills":[
"",
"",
""
],

"suggestions":[
"",
"",
""
],

"technicalSkills":90,
"projects":85,
"experience":75,
"education":88,

"interviewReady":86,

"companies":{
"google":80,
"microsoft":82,
"amazon":78,
"infosys":95
}

}

`;

const response = await askGemini(prompt);

let report;

try{

    report = JSON.parse(response);

}

catch(error){

    console.log(response);

    loading.classList.add("hidden");

    alert("Gemini returned invalid JSON.");

    return;

}

// ==============================
// SHOW RESULT
// ==============================

loading.classList.add("hidden");

result.classList.remove("hidden");

// ==============================
// UPDATE MAIN STATS
// ==============================

atsScore.innerHTML = report.ATS + "%";

atsStat.innerHTML = report.ATS + "%";

matchStat.innerHTML = report.match + "%";

readyStat.innerHTML = report.interviewReady + "%";

skillCount.innerHTML = report.missingSkills.length;

resumeSummary.innerHTML = report.summary;
// ==============================
// FILL LISTS
// ==============================

fillList(strengthList, report.strengths);
fillList(weaknessList, report.weaknesses);
fillList(skillList, report.missingSkills);
fillList(suggestionList, report.suggestions);

// ==============================
// INTERVIEW READINESS
// ==============================

readyFill.style.width = report.interviewReady + "%";

if(report.interviewReady >= 90){

    readyText.innerHTML = "Excellent 🚀";

}
else if(report.interviewReady >= 75){

    readyText.innerHTML = "Good 👍";

}
else if(report.interviewReady >= 60){

    readyText.innerHTML = "Average 🙂";

}
else{

    readyText.innerHTML = "Needs Improvement";

}

// ==============================
// COMPANY MATCH
// ==============================

googleMatch.innerHTML =
(report.companies?.google || 0) + "%";

microsoftMatch.innerHTML =
(report.companies?.microsoft || 0) + "%";

amazonMatch.innerHTML =
(report.companies?.amazon || 0) + "%";

infosysMatch.innerHTML =
(report.companies?.infosys || 0) + "%";

// ==============================
// PROGRESS BARS
// ==============================

techProgress.style.width =
(report.technicalSkills || 0) + "%";

projectProgress.style.width =
(report.projects || 0) + "%";

experienceProgress.style.width =
(report.experience || 0) + "%";

educationProgress.style.width =
(report.education || 0) + "%";

// ==============================
// STAR RATING
// ==============================

let stars = "";

if(report.ATS >= 90){

    stars = "⭐⭐⭐⭐⭐";
    ratingText.innerHTML = "Outstanding Resume";

}
else if(report.ATS >= 80){

    stars = "⭐⭐⭐⭐☆";
    ratingText.innerHTML = "Very Good Resume";

}
else if(report.ATS >= 70){

    stars = "⭐⭐⭐☆☆";
    ratingText.innerHTML = "Good Resume";

}
else if(report.ATS >= 60){

    stars = "⭐⭐☆☆☆";
    ratingText.innerHTML = "Needs Improvement";

}
else{

    stars = "⭐☆☆☆☆";
    ratingText.innerHTML = "Major Improvements Required";

}

resumeStars.innerHTML = stars;
// ==============================
// SAVE REPORT TO FIRESTORE
// ==============================

try {

    if (auth.currentUser) {

        await addDoc(

            collection(
                db,
                "users",
                auth.currentUser.uid,
                "resumeReports"
            ),

            {

                ATS: report.ATS,

                match: report.match,

                interviewReady: report.interviewReady,

                technicalSkills: report.technicalSkills,

                projects: report.projects,

                experience: report.experience,

                education: report.education,

                summary: report.summary,

                strengths: report.strengths,

                weaknesses: report.weaknesses,

                missingSkills: report.missingSkills,

                suggestions: report.suggestions,

                companies: report.companies,

                createdAt: serverTimestamp()

            }

        );

    }

}
catch(error){

    console.error("Firestore Error:", error);

}

}; // END analyzeBtn.onclick

// ======================================
// HELPER FUNCTION
// ======================================

function fillList(element, items){

    element.innerHTML = "";

    if(!items || items.length===0){

        element.innerHTML = "<li>No data available.</li>";

        return;

    }

    items.forEach(item=>{

        const li=document.createElement("li");

        li.textContent=item;

        element.appendChild(li);

    });

}

// ======================================
// DOWNLOAD REPORT
// ======================================

const downloadBtn=document.getElementById("downloadReport");

if(downloadBtn){

downloadBtn.onclick=()=>{

const content=`

========== INTERVIEW AI =========

ATS SCORE : ${atsScore.innerText}

Resume Match : ${matchStat.innerText}

Interview Ready : ${readyStat.innerText}

Resume Summary

${resumeSummary.innerText}

Strengths

${Array.from(strengthList.children).map(li=>"- "+li.innerText).join("\n")}

Weaknesses

${Array.from(weaknessList.children).map(li=>"- "+li.innerText).join("\n")}

Missing Skills

${Array.from(skillList.children).map(li=>"- "+li.innerText).join("\n")}

Suggestions

${Array.from(suggestionList.children).map(li=>"- "+li.innerText).join("\n")}

Generated by InterviewAI

`;

const blob=new Blob([content],{type:"text/plain"});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="Resume_Report.txt";

link.click();

};

}

console.log("✅ Resume Analyzer Loaded Successfully");