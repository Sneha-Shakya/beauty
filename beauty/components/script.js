import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  push
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-database.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "mobile-programming-c65fe.firebaseapp.com",
  databaseURL: "https://mobile-programming-c65fe-default-rtdb.firebaseio.com",
  projectId: "mobile-programming-c65fe",
  storageBucket: "mobile-programming-c65fe.firebasestorage.app",
  messagingSenderId: "654332904224",
  appId: "1:654332904224:web:03fb6587ced35f95fecd45"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// WRITE USER FUNCTION
window.writeUser = function () {

  const first_name = document.getElementById("first_name").value.trim();
  const last_name = document.getElementById("last_name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();
  const dob = document.getElementById("dob").value;
  const gender = document.getElementById("gender").value.trim();
  const marital_status = document.getElementById("marital_status").value.trim();
  const major = document.getElementById("major").value.trim();
  const dream_country = document.getElementById("dream_country").value.trim();

  if (!first_name || !last_name || !email) {
    alert("Please fill First Name, Last Name and Email");
    return;
  }

  const userData = {
    first_name,
    last_name,
    email,
    phone,
    address,
    dob,
    gender,
    marital_status,
    major,
    dream_country,
    created_at: new Date().toISOString()
  };

  const newUserRef = push(ref(db, "users"));

  set(newUserRef, userData)
    .then(() => {
      alert("User added successfully!");
      clearForm();
    })
    .catch(error => {
      alert("Error: " + error.message);
      console.error(error);
    });
};

// CLEAR FORM FUNCTION
function clearForm() {
  const fields = [
    "first_name",
    "last_name",
    "email",
    "phone",
    "address",
    "dob",
    "gender",
    "marital_status",
    "major",
    "dream_country"
  ];

  fields.forEach(id => {
    document.getElementById(id).value = "";
  });
}
