import { initializeApp, getApps, getApp } from "firebase/app";
import { 
  getFirestore, 
  collection, 
  setDoc, 
  doc, 
  onSnapshot, 
  deleteDoc, 
  query, 
  orderBy,
  serverTimestamp 
} from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";
import { RSVPFormData } from "./components/RSVPSection";

// Web app's Firebase configuration
export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDHnhF7B4dsdLh_S8EfxaNs8hpSpkUIzPI",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "bday-liz.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "bday-liz",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "bday-liz.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "278579129222",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:278579129222:web:f139f1abc7726c9c285a07",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-T4VNY6MEPG"
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId
);

// Initialize Firebase
export const app = isFirebaseConfigured 
  ? (!getApps().length ? initializeApp(firebaseConfig) : getApp())
  : null;

// Initialize Firestore
export const db = app ? getFirestore(app) : null;

// Initialize Analytics if supported in environment
if (typeof window !== "undefined" && app) {
  isSupported().then((supported) => {
    if (supported) {
      getAnalytics(app);
    }
  }).catch(() => {});
}

export const generateDocId = (fullName: string) => {
  return fullName
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "_")
    .replace(/_+/g, "_");
};

/**
 * Salva a confirmação no Firestore (em nuvem)
 */
export async function saveRSVPToCloud(data: RSVPFormData): Promise<boolean> {
  if (!db || !isFirebaseConfigured) {
    console.warn("Firebase não configurado ou indisponível. Salvando apenas localmente.");
    return false;
  }

  try {
    const docId = data.id || generateDocId(data.fullName) || String(Date.now());
    const rsvpRef = doc(db, "rsvps", docId);
    
    await setDoc(rsvpRef, {
      ...data,
      id: docId,
      cloudTimestamp: serverTimestamp(),
    }, { merge: true });

    return true;
  } catch (error) {
    console.error("Erro ao salvar no Firestore:", error);
    return false;
  }
}

/**
 * Escuta confirmações em tempo real no Firestore
 */
export function subscribeRSVPs(callback: (rsvps: RSVPFormData[]) => void): () => void {
  if (!db || !isFirebaseConfigured) {
    return () => {};
  }

  try {
    const rsvpsQuery = query(collection(db, "rsvps"), orderBy("submittedAt", "desc"));
    
    const unsubscribe = onSnapshot(rsvpsQuery, (snapshot) => {
      const items: RSVPFormData[] = [];
      snapshot.forEach((docSnap) => {
        const itemData = docSnap.data() as RSVPFormData;
        items.push({
          ...itemData,
          id: docSnap.id
        });
      });
      callback(items);
    }, (error) => {
      console.error("Erro no listener do Firestore:", error);
    });

    return unsubscribe;
  } catch (err) {
    console.error("Falha ao inicializar listener:", err);
    return () => {};
  }
}

/**
 * Remove uma confirmação do Firestore
 */
export async function deleteRSVPFromCloud(id: string): Promise<boolean> {
  if (!db || !isFirebaseConfigured) return false;

  try {
    await deleteDoc(doc(db, "rsvps", id));
    return true;
  } catch (error) {
    console.error("Erro ao deletar do Firestore:", error);
    return false;
  }
}
