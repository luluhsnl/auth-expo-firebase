import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // Tambahkan ini
import { getFirestore } from "firebase/firestore"; // Untuk database (opsional)

const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "to-dolist-4ad45.firebaseapp.com",
  projectId: "to-dolist-4ad45",
  storageBucket: "to-dolist-4ad45.firebasestorage.app",
  messagingSenderId: "929216911814",
  appId: "1:929216911814:web:e6e778aa45311964be7ac7",
  measurementId: "G-BD5B3WJX3F"
  // databaseURL dihapus jika tidak yakin
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Ekspor variabel auth agar bisa dipakai di file index.tsx
export const auth = getAuth(app);

// Ekspor db jika kamu nanti pakai Firestore
export const db = getFirestore(app);

export default app;