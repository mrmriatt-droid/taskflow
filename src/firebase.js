// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9jz3-GOxt_q0YUPuDG8o6X6T-nRTipng",
  authDomain: "taskflow-5e50b.firebaseapp.com",
  projectId: "taskflow-5e50b",
  storageBucket: "taskflow-5e50b.firebasestorage.app",
  messagingSenderId: "1006944957831",
  appId: "1:1006944957831:web:71759f647faf47032d8f22"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);