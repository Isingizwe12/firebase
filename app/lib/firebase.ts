// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCN7pknJ40KN70MNiQPcsMr53_yWnx-3RQ",
  authDomain: "my-first-firebase-projec-96d56.firebaseapp.com",
  projectId: "my-first-firebase-projec-96d56",
  storageBucket: "my-first-firebase-projec-96d56.firebasestorage.app",
  messagingSenderId: "1090612556841",
  appId: "1:1090612556841:web:3392c7169e0f5c36a5d838",
  measurementId: "G-Z2GG8W20Y8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db=getFirestore(app)