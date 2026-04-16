// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBPNpiJfyCEH0_MvB0CFUZlkiy2AtxBxX8",
  authDomain: "parcial2-14f2f.firebaseapp.com",
  projectId: "parcial2-14f2f",
  storageBucket: "parcial2-14f2f.firebasestorage.app",
  messagingSenderId: "436592166024",
  appId: "1:436592166024:web:f0b4d6c3b998f08315cb3d",
  measurementId: "G-E3G969EJ0N"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


