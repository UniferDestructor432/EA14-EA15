import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDtzC9OpT4VEuBL7eEbtTJt7dK3hj26fq0",
  authDomain: "registrousuarios-7898f.firebaseapp.com",
  projectId: "registrousuarios-7898f",
  storageBucket: "registrousuarios-7898f.firebasestorage.app",
  messagingSenderId: "201406033625",
  appId: "1:201406033625:web:a79598fc3fdb546487d8c8"
};

// ✅ Evita inicializar Firebase más de una vez
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
export const auth = getAuth(app);