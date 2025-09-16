// src/lib/firebase.ts
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import 'dotenv/config'

const firebaseConfig = {
  "projectId": "capstoneconnect",
  "appId": "1:103506898963:web:6bf81941fa3a540c5c0fe6",
  "storageBucket": "capstoneconnect.firebasestorage.app",
  "apiKey": process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  "authDomain": "capstoneconnect.firebaseapp.com",
  "messagingSenderId": "103506898963"
};

// Initialize Firebase
let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { app, auth, googleProvider };
