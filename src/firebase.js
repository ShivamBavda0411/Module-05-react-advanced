// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDRmgyEMyZ3r0zpBfSkBLfp1ayu3Kuz-UY",
  authDomain: "fir-e3f60.firebaseapp.com",
  projectId: "fir-e3f60",
  storageBucket: "fir-e3f60.firebasestorage.app",
  messagingSenderId: "452408534723",
  appId: "1:452408534723:web:dab83e056ee23312cd6476"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);


export {db};