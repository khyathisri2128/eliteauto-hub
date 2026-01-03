// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBWfFO894HqE5kliw3vNb-ECjJDPmpnygQ",
    authDomain: "eliteauto-hub-21dc2.firebaseapp.com",
    projectId: "eliteauto-hub-21dc2",
    storageBucket: "eliteauto-hub-21dc2.firebasestorage.app",
    messagingSenderId: "912328322812",
    appId: "1:912328322812:web:baeea55ea10ec643c07179"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);