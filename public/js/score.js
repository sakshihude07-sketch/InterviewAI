// =========================================
// SCORE MODULE
// =========================================

let interviewResult = {

    totalQuestions: 0,

    answered: 0,

    skipped: 0,

    technicalScore: 0,

    communicationScore: 0,

    confidenceScore: 0,

    overallScore: 0,

    strengths: [],

    improvements: []

};

// ------------------------------------------
// Technical Keywords
// ------------------------------------------

const technicalKeywords = [

    "html","css","javascript","react","node",

    "java","python","c++","sql","mongodb",

    "api","database","object","class",

    "function","array","loop","algorithm",

    "framework","git","github","firebase",

    "express","spring","django"

];

// ------------------------------------------
// Analyze Answer
// ------------------------------------------

function evaluateAnswer(answer){

    answer = answer.trim();

    if(answer===""){

        interviewResult.skipped++;

        return 0;

    }

    interviewResult.answered++;

    const words =
        answer.split(/\s+/);

    let score = 0;

    // -------------------------
    // Word Count
    // -------------------------

    if(words.length>=10)
        score+=10;

    if(words.length>=20)
        score+=10;

    if(words.length>=35)
        score+=10;

    // -------------------------
    // Technical Keywords
    // -------------------------

    let keywordCount=0;

    technicalKeywords.forEach(keyword=>{

        if(answer.toLowerCase().includes(keyword)){

            keywordCount++;

        }

    });

    score+=Math.min(keywordCount*3,30);

    interviewResult.technicalScore+=
        Math.min(keywordCount*3,30);

    // -------------------------
    // Communication
    // -------------------------

    if(answer.includes(".")) score+=5;

    if(answer.includes(",")) score+=3;

    if(words.length>=25){

        interviewResult.communicationScore+=8;

    }

    else{

        interviewResult.communicationScore+=4;

    }

    // -------------------------
    // Confidence
    // -------------------------

    if(words.length>=30){

        interviewResult.confidenceScore+=10;

    }

    else{

        interviewResult.confidenceScore+=6;

    }

    return Math.min(score,100);

}

// ------------------------------------------
// Final Result
// ------------------------------------------

function calculateFinalResult(){

    interviewResult.totalQuestions=
        getTotalQuestions();

    const totalPossible=
        interviewResult.totalQuestions*100;

    const obtained=

        interviewResult.technicalScore+

        interviewResult.communicationScore+

        interviewResult.confidenceScore;

    interviewResult.overallScore=
        Math.round(

            (obtained/totalPossible)*100

        );

    // --------------------------
    // Strengths
    // --------------------------

    if(interviewResult.technicalScore>50)

        interviewResult.strengths.push(
            "Strong Technical Knowledge"
        );

    if(interviewResult.communicationScore>40)

        interviewResult.strengths.push(
            "Good Communication"
        );

    if(interviewResult.confidenceScore>40)

        interviewResult.strengths.push(
            "Confident Responses"
        );

    // --------------------------
    // Improvements
    // --------------------------

    if(interviewResult.skipped>0)

        interviewResult.improvements.push(
            "Avoid skipping questions."
        );

    if(interviewResult.communicationScore<30)

        interviewResult.improvements.push(
            "Give more detailed answers."
        );

    if(interviewResult.technicalScore<30)

        interviewResult.improvements.push(
            "Improve technical concepts."
        );

    // --------------------------
    // Save Result
    // --------------------------

    localStorage.setItem(

        "interviewResult",

        JSON.stringify(interviewResult)

    );

}