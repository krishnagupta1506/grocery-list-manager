import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";





const firebaseConfig = {
  apiKey: "AIzaSyAACcd3Ulnbs4SgZT-ucGCKbp4A4sYRp-Y",
  authDomain: "grocery-list-manager-e8061.firebaseapp.com",
  projectId: "grocery-list-manager-e8061",
  storageBucket: "grocery-list-manager-e8061.firebasestorage.app",
  messagingSenderId: "1044145421197",
  appId: "1:1044145421197:web:77c07fe37efc7628ea1bc4",
  measurementId: "G-3CHQM007LZ"
};


//   const analytics = getAnalytics(app);

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)




