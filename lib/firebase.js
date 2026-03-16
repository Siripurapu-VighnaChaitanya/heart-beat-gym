import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBEHF9jLNnHuT2rqnyeNzBFspFxce81yUs",
  authDomain: "heart-beat-gym.firebaseapp.com",
  projectId: "heart-beat-gym",
  storageBucket: "heart-beat-gym.firebasestorage.app",
  messagingSenderId: "881631570711",
  appId: "1:881631570711:web:77d44fe485fa652819e552",
  measurementId: "G-PKZD5KSKLZ"
};

const app = initializeApp(firebaseConfig);

// Initialize Analytics conditionally as it only works in the browser
export const analytics = typeof window !== "undefined" ? isSupported().then(yes => yes ? getAnalytics(app) : null) : null;

export default app;
