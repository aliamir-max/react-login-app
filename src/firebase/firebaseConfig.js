import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDGzHly2uj9YJakZvQ72Ck_XFEWn-rNWV8",
  authDomain: "task-manager-app-6c2d3.firebaseapp.com",
  projectId: "task-manager-app-6c2d3",
  storageBucket: "task-manager-app-6c2d3.firebasestorage.app",
  messagingSenderId: "158416085050",
  appId: "1:158416085050:web:ca669631da974d26091503",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;