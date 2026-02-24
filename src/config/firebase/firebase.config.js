// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCZ5zgmNxpMKHmh1u7vgVyAilLuI6aTAp8",
  authDomain: "test-react-firebase-33f57.firebaseapp.com",
  projectId: "test-react-firebase-33f57",
  storageBucket: "test-react-firebase-33f57.firebasestorage.app",
  messagingSenderId: "456440953935",
  appId: "1:456440953935:web:c4de0d2db499250a653e3a"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
