// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  projectId: "curvy-connect-kenya",
  appId: "1:159793782772:web:5951d307ca151534dd63a1",
  storageBucket: "curvy-connect-kenya.firebasestorage.app",
  apiKey: "AIzaSyAl5bYF5E70OzQj2kGKpVTYYtNkf1hGjXo",
  authDomain: "curvy-connect-kenya.firebaseapp.com",
  messagingSenderId: "159793782772",
};


// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);


export { app, auth, db, storage };
