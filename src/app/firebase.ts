import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBzljwcG_IVE8JizZI9PU9JHtqrucOkaBw",
  authDomain: "gardalent-6a1bc.firebaseapp.com",
  projectId: "gardalent-6a1bc",
  appId: "1:547998342596:web:80273558c50227b3265891",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
