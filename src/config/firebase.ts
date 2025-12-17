// Firebase configuration
// TODO: Replace these with your actual Firebase config values from Firebase Console
// After creating Firebase project, update these values and add GoogleService-Info.plist
export const firebaseConfig = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  storageBucket: 'YOUR_PROJECT_ID.appspot.com',
  messagingSenderId: 'YOUR_SENDER_ID',
  appId: 'YOUR_APP_ID',
};

// Firestore Collections
export const COLLECTIONS = {
  USERS: 'users',
  SAVED_MOVIES: 'saved_movies',
} as const;
