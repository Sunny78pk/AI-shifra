import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "ai-shifra.firebaseapp.com",
  projectId: "ai-shifra",
  storageBucket: "ai-shifra.firebasestorage.app",
  messagingSenderId: "993131976589",
  appId: "1:993131976589:web:1b036c13023a79e9f28fc4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth , provider}

 