// src/lib/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// IMPORTANT: Înlocuiește cu configurația ta din Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyBFvMB-7C552IhFyhxK7f4MV8sqQlZd0CM",
  authDomain: "quote-craft-pro.firebaseapp.com",
  projectId: "quote-craft-pro",
  storageBucket: "quote-craft-pro.firebasestorage.app",
  messagingSenderId: "1009752097612",
  appId: "1:1009752097612:web:709e37c85461f4380f05e9",
  measurementId: "G-ERYPGDXHTY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

