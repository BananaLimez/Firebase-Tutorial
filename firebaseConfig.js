// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDMX_ImPHJCoO3a8yXp3ByEZkxYVG39xpo",
  authDomain: "fir-tutorial-3ff19.firebaseapp.com",
  projectId: "fir-tutorial-3ff19",
  storageBucket: "fir-tutorial-3ff19.firebasestorage.app",
  messagingSenderId: "200753558605",
  appId: "1:200753558605:web:6b939cff3db66445bb1804",
  measurementId: "G-S7Y01NG4FM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);