// src/firebase/config.js
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';
import 'firebase/compat/storage';


const firebaseConfig = {
  apiKey: "AIzaSyBtS-6zxxFw_xyRzjkKPeiZrf2pIQvsUwQ",
  authDomain: "olx-clone-2f9da.firebaseapp.com",
  projectId: "olx-clone-2f9da",
  storageBucket: "olx-clone-2f9da.appspot.com",
  messagingSenderId: "844833008725",
  appId: "1:844833008725:web:7a3334f34d20884354f8dc",
  measurementId: "G-JQH2TG1BCL"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

export default firebase;

