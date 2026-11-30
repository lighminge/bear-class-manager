import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";

// 最高權限系統管理員 Google 信箱（須與 firestore.rules 一致）
export const ADMIN_EMAIL = "lighminge@gmail.com";

export function isAdminEmail(email?: string | null): boolean {
  return Boolean(email && email.trim().toLowerCase() === ADMIN_EMAIL);
}

// 系統變數（優先讀取 Vite 環境變數，未設定時使用預設專案綁定值）
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyC0jlWhJ-9J969SuuHt3uZVaHJaoOXTMus",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "github-class-info.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "github-class-info",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "github-class-info.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "875585105725",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:875585105725:web:9d2c3ffc03f4e9b2fbdf54",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-HM8WZTSBVN",
};

const app = initializeApp(firebaseConfig);

// 🛡️ reCAPTCHA v3 (Firebase App Check) 安全設定 🛡️
const recaptchaSiteKey =
  import.meta.env.VITE_RECAPTCHA_SITE_KEY || "6Lemz84sAAAAANdzXXLXB5IDIikNbII4BQDQebCY";

if (typeof window !== "undefined") {
  initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider(recaptchaSiteKey),
    isTokenAutoRefreshEnabled: true,
  });
}

const auth = getAuth(app);
const db = getFirestore(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export {
  app,
  auth,
  db,
  googleProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
};
