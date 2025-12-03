// -----------------------------
// Firebase Configuration
// -----------------------------

const firebaseConfig = {
    apiKey: "AIzaSyBet5RTZFpMRn8mWnK5NM8l16-aQv2n4MM",
    authDomain: "restaurant-2de2e.firebaseapp.com",
    projectId: "restaurant-2de2e",
    storageBucket: "restaurant-2de2e.firebasestorage.app",
    messagingSenderId: "1082571582280",
    appId: "1:1082571582280:web:6d491f656fe757ca73a17d",
    measurementId: "G-MCQVSM47D6"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Global references
window._auth = firebase.auth();
window._db = firebase.firestore();
window._storage = firebase.storage();
