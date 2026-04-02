
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyDC8qetjSQGhsUGk2Udh9bLCYBM72kQoyw",
  authDomain: "budgettracker-632f3.firebaseapp.com",
  projectId: "budgettracker-632f3",
  storageBucket: "budgettracker-632f3.firebasestorage.app",
  messagingSenderId: "236903812657",
  appId: "1:236903812657:web:bcf625bbadaa8b4c148f10",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); 

export default app;