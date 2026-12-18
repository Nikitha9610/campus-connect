import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyD7qPU6OUvTLwL_q3hYpxd9PJQmLJqDtdM',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'college-connect-ad363.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'college-connect-ad363',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'college-connect-ad363.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '511580303980',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:511580303980:web:113e95da4b8bed67465e49',
}

const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db = getFirestore(app)
export const storage = getStorage(app)
export default app
