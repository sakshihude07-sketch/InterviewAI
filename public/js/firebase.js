import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyACYmcs5cCij7wbl7u8bd5GLhxnm66nFwI",
  authDomain: "interviewai-cab04.firebaseapp.com",
  projectId: "interviewai-cab04",
  storageBucket: "interviewai-cab04.firebasestorage.app",
  messagingSenderId: "567335752265",
  appId: "1:567335752265:web:a0a6d00ffead4700a46598"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = getFirestore(app);

export const googleProvider = new GoogleAuthProvider();