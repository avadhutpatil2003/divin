// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBcHOtRNKMwAHpL3jiKF4FCaBNs6jN-AKs",
  authDomain: "devine-fc568.firebaseapp.com",
  projectId: "devine-fc568",
  storageBucket: "devine-fc568.firebasestorage.app",
  messagingSenderId: "181683173287",
  appId: "1:181683173287:web:42c3c56cce8781ab4e2882",
  measurementId: "G-Z6P265YTXG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize & export services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;