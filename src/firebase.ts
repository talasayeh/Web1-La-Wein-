// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBDpoTlmUT62Z1iPHqx-2ge1WKGRt-cy38",
  authDomain: "web1-lawein.firebaseapp.com",
  projectId: "web1-lawein",
  storageBucket: "web1-lawein.firebasestorage.app",
  messagingSenderId: "928270160895",
  appId: "1:928270160895:web:448afd15b1a14641944dca",
  measurementId: "G-JWHDB9QTJ8",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
