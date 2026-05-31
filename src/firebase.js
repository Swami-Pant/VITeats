import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDD5hU9SgtQ9EmYtNO2pOXYkA7txGgjCz4",
  authDomain: "foodmap-73e04.firebaseapp.com",
  projectId: "foodmap-73e04",
  storageBucket: "foodmap-73e04.firebasestorage.app",
  messagingSenderId: "1058764970081",
  appId: "1:1058764970081:web:19bf0b3b8768945184f220"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);