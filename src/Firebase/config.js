// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB617UDfYuD_ujZWI4Fd2XcpmcD1ZCf2YI",
  authDomain: "edya2-cd5c1.firebaseapp.com",
  projectId: "edya2-cd5c1",
  storageBucket: "edya2-cd5c1.firebasestorage.app",
  messagingSenderId: "409550217320",
  appId: "1:409550217320:web:765809ebad39cba8795bdd",
  measurementId: "G-L7JXDQBD4G"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


