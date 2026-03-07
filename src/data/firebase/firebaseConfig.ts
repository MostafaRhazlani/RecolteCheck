import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage';
import { FirebaseApp, getApp, getApps, initializeApp } from "firebase/app";
// @ts-expect-error - Firebase typings for React Native persistence are occasionally missing in some TypeScript versions
import { Auth, getAuth, getReactNativePersistence, initializeAuth } from "firebase/auth";
import { Database, getDatabase } from "firebase/database";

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
let app: FirebaseApp;
let auth: Auth;
const apps = getApps();

if (apps.length === 0) {
  app = initializeApp(firebaseConfig);
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage)
  });
} else {
  app = getApp();
  auth = getAuth(app);
}

const database: Database = getDatabase(app);

export { app, auth, database };
