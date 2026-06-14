import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-analytics.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "restaurant-website-8d46b.firebaseapp.com",
  projectId: "restaurant-website-8d46b",
  storageBucket: "restaurant-website-8d46b.firebasestorage.app",
  messagingSenderId: "473108303794",
  appId: "1:473108303794:web:f556610076fce04a4f5eab",
  measurementId: "G-925KKZ37SL"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

window.handleFormSubmit = async function(btn) {
   // உங்கள் existing handleFormSubmit code
};