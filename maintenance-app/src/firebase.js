import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBX5gZ15MZZFFD2aNuTC535uc-TobfAxWw",
  authDomain: "campus-maintenance-d7d16.firebaseapp.com",
  projectId: "campus-maintenance-d7d16",
  storageBucket: "campus-maintenance-d7d16.firebasestorage.app",
  messagingSenderId: "128717950930",
  appId: "1:128717950930:web:b09452fd49b883737f020b"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);