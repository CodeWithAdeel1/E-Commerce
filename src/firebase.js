import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDoSgge157O3qTjPqAQaBOKR0tUFz20YyM",
  authDomain: "project1-54f6f.firebaseapp.com",
  projectId: "project1-54f6f",
  storageBucket: "project1-54f6f.firebasestorage.app",
  messagingSenderId: "523874647859",
  appId: "1:523874647859:web:786b797961da28cf79c846",
  measurementId: "G-KQCKRCY07X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();


// Optional: To force Google account selection every time
googleProvider.setCustomParameters({
  prompt: 'select_account',
});
