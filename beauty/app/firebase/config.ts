// firebaseConfig.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// 🔹 Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyArYU2mB3niSXz6MD9C6F5WTcyTT2Nl5wg",
  authDomain: "gobeauty-f72dc.firebaseapp.com",
  projectId: "gobeauty-f72dc",
  storageBucket: "gobeauty-f72dc.firebasestorage.app",
  messagingSenderId: "107304115686",
  appId: "1:107304115686:web:9e46ac617f2b98cac9ca27",
  databaseURL: "https://gobeauty-f72dc-default-rtdb.firebaseio.com"
};

// 🔹 Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔹 Enable Authentication
export const auth = getAuth(app);

// 🔹 Enable Realtime Database
export const database = getDatabase(app);

export default app;