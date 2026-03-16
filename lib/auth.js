import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged, createUserWithEmailAndPassword } from "firebase/auth";
import app from "./firebase";

export const auth = getAuth(app);

export const loginAdmin = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const logout = () => {
  return signOut(auth);
};

export const registerUser = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};
