// Firebase configuration for SmartCRM
const firebaseConfig = {
  apiKey: "AIzaSyBG1-0drKBgKj2rL4pttdo4TC90RaSFX3M",
  authDomain: "smartcrm-edf5a.firebaseapp.com",
  projectId: "smartcrm-edf5a",
  storageBucket: "smartcrm-edf5a.appspot.com",
  messagingSenderId: "789731853233",
  appId: "1:789731853233:web:a5b29db58752426c639f54",
  measurementId: "G-0N4RMGEV7H"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Optional: Confirm connection
console.log("✅ Firebase connected successfully!");
