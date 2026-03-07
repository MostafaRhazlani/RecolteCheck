import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getDatabase, Database } from "firebase/database";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBijyB22cxt29v4FrSqzrt4mC8DpM8zQ8w",
  authDomain: "recoltecheck.firebaseapp.com",
  databaseURL: "https://recoltecheck-default-rtdb.firebaseio.com",
  projectId: "recoltecheck",
  storageBucket: "recoltecheck.firebasestorage.app",
  messagingSenderId: "54072540387",
  appId: "1:54072540387:web:1536e84b4c6e5f0b7f99d6",
  measurementId: "G-1PKMCVX9QE"
};

// Singleton initialisation
const app: FirebaseApp = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Exported service instances
const auth: Auth = getAuth(app);
const database: Database = getDatabase(app);

export { app, auth, database };