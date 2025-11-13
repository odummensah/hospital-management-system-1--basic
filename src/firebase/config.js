// src/firebase/config.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA7XB5LnArQHaV0fYCGHc7echDzd0Q1PVk",
  authDomain: "hospital-management-syst-1a63d.firebaseapp.com",
  projectId: "hospital-management-syst-1a63d",
  storageBucket: "hospital-management-syst-1a63d.firebasestorage.app",
  messagingSenderId: "861922360654",
  appId: "1:861922360654:web:dbb1deeac3ff50c677721f"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
