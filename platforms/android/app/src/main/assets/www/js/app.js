// Firebase v9+ Modular SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import { getAuth, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD1af5FcyBU22O7loH9ZAIrAUqnPlq_TQM",
  authDomain: "smartcrm-edf5a.firebaseapp.com",
  projectId: "smartcrm-edf5a",
  storageBucket: "smartcrm-edf5a.appspot.com",
  messagingSenderId: "285220443935",
  appId: "1:285220443935:web:d6ba192eb5cae56cde822a"
};
document.addEventListener('deviceready', function() {
    console.log("Device is ready — skipping login.");

    // Directly open the main page
    window.location.href = "home.html";  // or dashboard.html if that’s your main screen
});
