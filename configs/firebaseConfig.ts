// Import the functions you need from the SDKs you need
import { Analytics, getAnalytics, isSupported } from "firebase/analytics";
import { FirebaseApp, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
// Using EXPO_PUBLIC prefix to make them available in the client entry
const firebaseConfig = {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || "AIzaSyAjeqeov1fEozBc_-aDNmYnY2c7JqLFuoM",
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || "ishara-coffee.firebaseapp.com",
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || "ishara-coffee",
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || "ishara-coffee.firebasestorage.app",
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "405353498617",
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || "1:405353498617:web:5f977512f3160c70021f28",
    measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-CM8416TB3Q"
};

// Initialize Firebase
const app: FirebaseApp = initializeApp(firebaseConfig);

// Initialize Firebase Auth, Firestore & Storage
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

/**
 * Typed async getter for Firebase Analytics.
 * Handles environment support check properly.
 */
let analyticsInstance: Analytics | null = null;

export const getAnalyticsInstance = async (): Promise<Analytics | null> => {
    if (analyticsInstance) return analyticsInstance;

    try {
        const supported = await isSupported();
        if (supported) {
            analyticsInstance = getAnalytics(app);
            return analyticsInstance;
        }
    } catch (e) {
        console.warn("Firebase Analytics initialization failed:", e);
    }
    return null;
};

export { app, auth, db, firebaseConfig, storage };

