import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {

  apiKey:
    "AIzaSyAbme7QdnMymkEx3OrS8Mb2QsBvZmufqq4",

  authDomain:
    "skillsbridge-ec665.firebaseapp.com",

  projectId:
    "skillsbridge-ec665",

  storageBucket:
    "skillsbridge-ec665.firebasestorage.app",

  messagingSenderId:
    "66379416780",

  appId:
    "1:66379416780:web:e7cc067eda15f953296e69"
};

console.log(
  "Firebase Config:",
  firebaseConfig
);

const app =
  initializeApp(firebaseConfig);

export const auth =
  getAuth(app);

console.log(
  "Firebase Initialized"
);
