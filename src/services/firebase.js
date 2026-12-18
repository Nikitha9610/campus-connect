import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyCYbEnJgjzEpXAK-HxAoq2goCnZ-dgEYqc',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'college-life-7b231.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'college-life-7b231',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'college-life-7b231.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '634643114276',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:634643114276:web:ca75b631ec6de357f3ebb1',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
export default app
