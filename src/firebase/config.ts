import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getMessaging, isSupported } from 'firebase/messaging';

// 🔧 CONFIGURATION FIREBASE À COMPLÉTER
// Remplacez ces valeurs par celles de votre projet Firebase
// Vous pouvez les trouver dans : Firebase Console > Project Settings > Your apps

// MODE DEMO: Pour tester l'application sans Firebase, définissez DEMO_MODE à true
export const DEMO_MODE = false;

const firebaseConfig = {
 apiKey: "AIzaSyCyP8c_peZI5w5Af7lpJ9tVYpQM0H4Udbs",
  authDomain: "birthday-reminder-edifice.firebaseapp.com",
  projectId: "birthday-reminder-edifice",
  storageBucket: "birthday-reminder-edifice.firebasestorage.app",
  messagingSenderId: "579979830844",
  appId: "1:579979830844:web:a9a051f0fa1f935eabc539",
  measurementId: "G-9H176EVBRZ" // Optionnel
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Initialize messaging (only if supported)
let messaging: any = null;
isSupported().then(supported => {
  if (supported) {
    messaging = getMessaging(app);
  }
});

export { messaging };
export default app;