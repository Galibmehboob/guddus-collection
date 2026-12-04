import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyD2qa1cBZGQ1-iP0ctgENZQW1lZMAYf2iM",
    authDomain: "guddus-collections.firebaseapp.com",
    projectId: "guddus-collections",
    storageBucket: "guddus-collections.firebasestorage.app",
    messagingSenderId: "664062808160",
    appId: "1:664062808160:web:7c9b42c43f07913bb87305",
    measurementId: "G-Y7KZZ1VDQ3",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);