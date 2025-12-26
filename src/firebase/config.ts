// Firebase configuration
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  // Replace with your Firebase config
  apiKey: "AIzaSyBZFEm33UyNP1gYHRQ0KRHFHTSO46N-F-c",
  authDomain: "empathyhms.firebaseapp.com",
  projectId: "empathyhms",
  storageBucket: "empathyhms.firebasestorage.app",
  messagingSenderId: "253352821217",
  appId: "1:253352821217:web:0c591f859ae76e829b12a0"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);