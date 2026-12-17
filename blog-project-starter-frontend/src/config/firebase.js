// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"

const firebaseConfig = {
  apiKey: "AIzaSyApETAcB0mb8DAtvQjnKvbdrciEOcDmRro",
  authDomain: "blog-portfolio-f324f.firebaseapp.com",
  projectId: "blog-portfolio-f324f",
  storageBucket: "blog-portfolio-f324f.firebasestorage.app",
  messagingSenderId: "299412504464",
  appId: "1:299412504464:web:e43ac63b1762d63600fd15",
  measurementId: "G-0C80M5PN9W"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default auth;