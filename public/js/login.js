// Firebase Imports
import { auth, db, googleProvider } from "./firebase.js";

import {
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    doc,
    getDoc,
    setDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const googleBtn = document.getElementById("googleBtn");

googleBtn.addEventListener("click", async () => {

    try {

        const result = await signInWithPopup(auth, googleProvider);

        const user = result.user;

        const userRef = doc(db, "users", user.uid);

        const snap = await getDoc(userRef);

        if (!snap.exists()) {

            await setDoc(userRef, {

                name: user.displayName || "User",

                email: user.email,

                photo: user.photoURL,

                credits: 10,

                completed: 0,

                averageRating: 0,

                level: "Beginner",

                joinedAt: serverTimestamp()

            });

        }

        window.location.href = "interview.html";
    }
    

    catch (error) {

        console.error(error);

        alert(error.message);

    }

});