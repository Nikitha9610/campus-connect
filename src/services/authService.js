import {
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth } from './firebase'
import { SUPER_ADMIN_EMAIL } from '../utils/constants'

const googleProvider = new GoogleAuthProvider()

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider)
    return result.user
  } catch (error) {
    console.error('Google sign-in error:', error)
    throw error
  }
}

export const getGoogleSignInErrorMessage = (error) => {
  switch (error?.code) {
    case 'auth/configuration-not-found':
      return 'Google sign-in is not enabled for this Firebase project yet. In Firebase Console, open Authentication → Sign-in method, enable Google, select a support email, and save. Then add localhost to Authentication → Settings → Authorized domains and restart the app.'
    case 'auth/operation-not-allowed':
      return 'Google is disabled as a sign-in provider. Enable it in Firebase Console → Authentication → Sign-in method.'
    case 'auth/unauthorized-domain':
      return 'This website domain is not authorized for Firebase sign-in. Add localhost (or the current hosting domain) in Firebase Console → Authentication → Settings → Authorized domains.'
    case 'auth/invalid-api-key':
      return 'Firebase rejected the configured API key. Check the Firebase environment values and restart the development server.'
    case 'auth/popup-closed-by-user':
      return 'Sign-in was cancelled.'
    default:
      return error?.message || 'Google sign-in could not be completed.'
  }
}

export const logOut = async () => {
  try {
    await signOut(auth)
  } catch (error) {
    console.error('Sign out error:', error)
    throw error
  }
}

export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback)
}

export const getUserRole = (email) => {
  if (!email) return 'organizer'
  return email.toLowerCase() === SUPER_ADMIN_EMAIL.toLowerCase()
    ? 'super-admin'
    : 'organizer'
}
