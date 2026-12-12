// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDGQxoCEZcURWsrDrAQ66Kv4vrMoE6V0Dg",
  authDomain: "colegio-fb4e2.firebaseapp.com",
  projectId: "colegio-fb4e2",
  storageBucket: "colegio-fb4e2.firebasestorage.app",
  messagingSenderId: "785322752004",
  appId: "1:785322752004:web:4045beb15f4a5abbf9dd51",
  measurementId: "G-SHB6JH0SFT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };