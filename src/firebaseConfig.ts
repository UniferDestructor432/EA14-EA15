// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDtzC9OpT4VEuBL7eEbtTJt7dK3hj26fq0",
  authDomain: "registrousuarios-7898f.firebaseapp.com",
  projectId: "registrousuarios-7898f",
  storageBucket: "registrousuarios-7898f.firebasestorage.app",
  messagingSenderId: "201406033625",
  appId: "1:201406033625:web:a79598fc3fdb546487d8c8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);