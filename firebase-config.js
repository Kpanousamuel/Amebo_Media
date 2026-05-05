// Firebase Configuration
// Get your config from: https://console.firebase.google.com
// Project Settings > Your apps > Web > Firebase SDK snippet

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);

// Initialize Firestore
const db = firebase.firestore(app);

// Initialize Storage
const storage = firebase.storage(app);

// Initialize Auth
const auth = firebase.auth(app);

// Export for use in other scripts
window.firebase = firebase;
window.db = db;
window.storage = storage;
window.auth = auth;

console.log('Firebase initialized successfully');
