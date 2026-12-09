import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getDatabase, Database, ref, push, set } from 'firebase/database';
import { getAnalytics, isSupported as isAnalyticsSupported, Analytics } from 'firebase/analytics';

export const FIREBASE_DATABASE_URL =
  process.env.NEXT_PUBLIC_FIREBASE_DATABASE_URL ||
  'https://ceeyemmarinefood-default-rtdb.firebaseio.com';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'ceeyemmarinefood.firebaseapp.com',
  databaseURL: FIREBASE_DATABASE_URL,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'ceeyemmarinefood',
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || 'ceeyemmarinefood.firebasestorage.app',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || '',
};

let cachedApp: FirebaseApp | null = null;
let cachedDb: Database | null = null;
let cachedAnalytics: Analytics | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (typeof window === 'undefined') return null;
  if (!cachedApp) {
    cachedApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    if (firebaseConfig.measurementId && !cachedAnalytics) {
      void isAnalyticsSupported().then((supported) => {
        if (supported && cachedApp && !cachedAnalytics) {
          cachedAnalytics = getAnalytics(cachedApp);
        }
      });
    }
  }
  return cachedApp;
}

export function getRealtimeDb(): Database | null {
  if (typeof window === 'undefined') return null;
  if (!cachedDb) {
    const app = getFirebaseApp();
    if (!app) return null;
    cachedDb = getDatabase(app, FIREBASE_DATABASE_URL);
  }
  return cachedDb;
}

export async function pushToRealtimeDb(
  path: string,
  payload: Record<string, unknown>
): Promise<{ ok: boolean; id?: string; error?: string }> {
  try {
    const db = getRealtimeDb();
    if (!db) return { ok: false, error: 'Firebase client unavailable during SSR' };
    const listRef = ref(db, path);
    const newRef = push(listRef);
    await set(newRef, {
      ...payload,
      createdAt: new Date().toISOString(),
    });
    return { ok: true, id: newRef.key || undefined };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Firebase write failed';
    return { ok: false, error: message };
  }
}
