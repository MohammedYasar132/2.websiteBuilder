
import { initializeApp } from "firebase/app";

import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-webbuilder-2ae8e.firebaseapp.com",
  projectId: "ai-webbuilder-2ae8e",
  storageBucket: "ai-webbuilder-2ae8e.firebasestorage.app",
  messagingSenderId: "893793889954",
  appId: "1:893793889954:web:c4ceb871a51fb92b3eb1fb",
  measurementId: "G-SHXB3GNCPB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth= getAuth(app)
const provider=new GoogleAuthProvider()

export {auth,provider}
