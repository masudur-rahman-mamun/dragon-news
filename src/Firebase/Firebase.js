// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDK477geF2pSE3oljwzsHklIKDKVBnoLz0",
  authDomain: "dragon-news-a1057.firebaseapp.com",
  projectId: "dragon-news-a1057",
  storageBucket: "dragon-news-a1057.firebasestorage.app",
  messagingSenderId: "869911261447",
  appId: "1:869911261447:web:2cde16662738ec34aed5a2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default const auth = getAuth(app)