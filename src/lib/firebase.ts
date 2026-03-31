import { initializeApp } from 'firebase/app';
import { getFirestore, type Firestore } from 'firebase/firestore';

export function isFirebaseConfigured(): boolean {
    const e = import.meta.env;
    return (
        !!e.VITE_FIREBASE_API_KEY &&
        !!e.VITE_FIREBASE_AUTH_DOMAIN &&
        !!e.VITE_FIREBASE_PROJECT_ID &&
        !!e.VITE_FIREBASE_STORAGE_BUCKET &&
        !!e.VITE_FIREBASE_MESSAGING_SENDER_ID &&
        !!e.VITE_FIREBASE_APP_ID
    );
}

function getFirebaseConfig() {
    return {
        apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
        authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
        projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
        storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
        messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
        appId: import.meta.env.VITE_FIREBASE_APP_ID,
    };
}

let db: Firestore | null = null;

/** Shared Firestore instance; throws if Firebase env vars are missing. */
export function getFirestoreDb(): Firestore {
    if (!isFirebaseConfigured()) {
        throw new Error('Firebase is not configured. Set VITE_FIREBASE_* in .env');
    }
    if (!db) {
        const app = initializeApp(getFirebaseConfig());
        db = getFirestore(app);
    }
    return db;
}
