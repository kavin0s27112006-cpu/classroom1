
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// TODO: Replace with your actual Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyB9XrGRL9jEwlgONDLV_fxxZkWJxPRa3gU",
  authDomain: "cls-room-hm.firebaseapp.com",
  projectId: "cls-room-hm",
  storageBucket: "cls-room-hm.firebasestorage.app",
  messagingSenderId: "817769402796",
  appId: "1:817769402796:web:9dfdd42e9277dbb9ceaa09",
  measurementId: "G-EYJL5ZNGND"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
