import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCRGXRwc2yhV1X15VDQhAkR287U0-7EeSg",
  authDomain: "studio-8704695090-dfa42.firebaseapp.com",
  projectId: "studio-8704695090-dfa42",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: "1025695213168",
  appId: "1:1025695213168:web:e43ac5766a6d61aa94b6b5",
};

const app: FirebaseApp = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth: Auth = getAuth(app);
const db: Firestore = getFirestore(app);

export { app, auth, db };
