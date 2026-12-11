
// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDd7DOr-tFkMzT-nU8jrb1Rt-dGQlnIE9E",
  authDomain: "eventora-d2579.firebaseapp.com",
  projectId: "eventora-d2579",
  storageBucket: "eventora-d2579.firebasestorage.app",
  messagingSenderId: "813002244010",
  appId: "1:813002244010:web:a4e5030ca92138366e75d3"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Connect to Firestore database
const db = firebase.firestore();
const auth = firebase.auth();

auth.signInAnonymously()
  .then(() => {
    console.log("Eventora user signed in successfully!");
  })
  .catch((error) => {
    console.error("Authentication error:", error);
    alert("Authentication error: " + error.message);
  });

// Make database available to website scripts
window.db = db;

