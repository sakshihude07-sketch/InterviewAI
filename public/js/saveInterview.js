import { auth, db } from "./firebase.js";

import {

    collection,
    addDoc

} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

export async function saveInterview(report){

    const user = auth.currentUser;

    if(!user){

        console.log("User not logged in");

        return;

    }

    try{

        await addDoc(

            collection(db,"users",user.uid,"interviews"),

            {

                role: report.role,

                score: report.score,

                communication: report.communication,

                technical: report.technical,

                confidence: report.confidence,

                problemSolving: report.problemSolving,

                feedback: report.feedback,

                date: new Date()

            }

        );

        console.log("Interview Saved");

    }

    catch(error){

        console.log(error);

    }

}