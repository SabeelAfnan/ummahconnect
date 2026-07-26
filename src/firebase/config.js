// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBYmuNbKg8Fq2ZaTzpgaSsVhcJgZGu191g",
  authDomain: "ummahconnect-8a2b7.firebaseapp.com",
  projectId: "ummahconnect-8a2b7",
  storageBucket: "ummahconnect-8a2b7.firebasestorage.app",
  messagingSenderId: "985945259505",
  appId: "1:985945259505:web:a0e288330be70e15699850"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;