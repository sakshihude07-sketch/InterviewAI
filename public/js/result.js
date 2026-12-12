// ==========================================
// InterviewAI Result Script
// ==========================================

// Interview Data
const score = Number(localStorage.getItem("score")) || 0;
const role = localStorage.getItem("selectedRole") || "Not Selected";
const experience = localStorage.getItem("selectedExperience") || "Fresher";

// Elements
const overallScore = document.getElementById("overallScore");
const status = document.getElementById("status");
const stars = document.getElementById("stars");
const summary = document.getElementById("summary");

const roleName = document.getElementById("roleName");
const experienceName = document.getElementById("experienceName");
const interviewDate = document.getElementById("interviewDate");

const communicationBar = document.getElementById("communicationBar");
const technicalBar = document.getElementById("technicalBar");
const confidenceBar = document.getElementById("confidenceBar");
const problemBar = document.getElementById("problemBar");

const communicationValue = document.getElementById("communicationValue");
const technicalValue = document.getElementById("technicalValue");
const confidenceValue = document.getElementById("confidenceValue");
const problemValue = document.getElementById("problemValue");

const strengths = document.getElementById("strengths");
const improve = document.getElementById("improve");

// Show Interview Info
roleName.textContent = role;
experienceName.textContent = experience;
interviewDate.textContent = new Date().toLocaleString();

// Animate Score
let current = 0;

const animation = setInterval(() => {

    if(current >= score){

        clearInterval(animation);

        return;

    }

    current++;

    overallScore.textContent = current + "%";

},15);

// Skill Distribution
const communication = Math.min(score + 5,100);
const technical = Math.max(score - 5,0);
const confidence = Math.min(score + 2,100);
const problem = Math.max(score - 8,0);

communicationBar.style.width = communication + "%";
technicalBar.style.width = technical + "%";
confidenceBar.style.width = confidence + "%";
problemBar.style.width = problem + "%";

communicationValue.textContent = communication + "%";
technicalValue.textContent = technical + "%";
confidenceValue.textContent = confidence + "%";
problemValue.textContent = problem + "%";

// Result
if(score >= 90){

    status.textContent="🏆 Excellent";

    stars.textContent="★★★★★";

    summary.textContent="Excellent interview performance. Your answers demonstrated strong technical understanding and confidence.";

    strengths.innerHTML=`
        <li>Excellent communication</li>
        <li>Strong technical knowledge</li>
        <li>Confident answers</li>
    `;

    improve.innerHTML=`
        <li>Continue solving advanced interview problems.</li>
    `;

}
else if(score>=75){

    status.textContent="✅ Good";

    stars.textContent="★★★★☆";

    summary.textContent="Good performance. You answered most questions well with a few areas needing improvement.";

    strengths.innerHTML=`
        <li>Good communication</li>
        <li>Logical thinking</li>
        <li>Good confidence</li>
    `;

    improve.innerHTML=`
        <li>Give more practical examples.</li>
        <li>Improve technical depth.</li>
    `;

}
else if(score>=60){

    status.textContent="🙂 Average";

    stars.textContent="★★★☆☆";

    summary.textContent="You have a basic understanding but should strengthen your concepts before real interviews.";

    strengths.innerHTML=`
        <li>Basic concepts are clear</li>
        <li>Good effort</li>
    `;

    improve.innerHTML=`
        <li>Practice more coding questions.</li>
        <li>Improve communication.</li>
        <li>Answer with more confidence.</li>
    `;

}
else if(score>=40){

    status.textContent="⚠ Needs Improvement";

    stars.textContent="★★☆☆☆";

    summary.textContent="Several answers were incomplete. Spend more time revising the fundamentals.";

    strengths.innerHTML=`
        <li>Completed the interview.</li>
    `;

    improve.innerHTML=`
        <li>Revise core concepts.</li>
        <li>Practice mock interviews.</li>
        <li>Improve confidence.</li>
    `;

}
else{

    status.textContent="❌ Poor";

    stars.textContent="★☆☆☆☆";

    summary.textContent="Most answers were incorrect or missing. Practice the basics and try another interview.";

    strengths.innerHTML=`
        <li>Completed the interview.</li>
    `;

    improve.innerHTML=`
        <li>Answer every question.</li>
        <li>Study technical fundamentals.</li>
        <li>Practice daily.</li>
    `;

}

// Buttons
document.getElementById("retryBtn").onclick=()=>{

    localStorage.removeItem("score");

    window.location.href="interview.html";

};

document.getElementById("landingBtn").onclick = () => {

    localStorage.removeItem("score");
    localStorage.removeItem("answers");

    window.location.href = "index.html";

};


document.getElementById("downloadBtn").onclick=()=>{

    const report=`
InterviewAI Report

Role : ${role}

Experience : ${experience}

Score : ${score}%

Communication : ${communication}%

Technical : ${technical}%

Confidence : ${confidence}%

Problem Solving : ${problem}%

Status : ${status.textContent}

Summary

${summary.textContent}
`;

    const blob=new Blob([report],{type:"text/plain"});

    const link=document.createElement("a");

    link.href=URL.createObjectURL(blob);

    link.download="InterviewAI_Report.txt";

    link.click();

};