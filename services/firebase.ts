// ============================================================
// 📁 services/firebase.ts
// Ce fichier configure Firebase pour votre application
// ============================================================

import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import type { Auth } from "firebase/auth";
import {
    getAuth,
    // @ts-ignore
    getReactNativePersistence,
    initializeAuth
} from "firebase/auth";
import { Platform } from "react-native";

// ⚠️ IMPORTANT : Remplacez ces valeurs par les VÔtres !
// Vous les trouverez dans votre console Firebase :
// https://console.firebase.google.com → Paramètres du projet → Config
const firebaseConfig = {
    apiKey: "AIzaSyA50xH481rnCaVJ3e1XT7EduT-9sh1ksYQ",
    authDomain: "projet-app2-92d63.firebaseapp.com",
    projectId: "projet-app2-92d63",
    storageBucket: "projet-app2-92d63.firebasestorage.app",
    messagingSenderId: "167079723699",
    appId: "1:167079723699:web:60fa7140d6aaa0829f26c6",
    measurementId: "G-ZEBCMM5VZN"
};

// On initialise Firebase avec la configuration
const app = initializeApp(firebaseConfig);

// On initialise l'authentification
// Sur mobile, on utilise AsyncStorage pour garder l'utilisateur connecté
// même quand il ferme l'app
let auth: Auth;
if (Platform.OS === "web") {
    auth = getAuth(app);
} else {
    auth = initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
    });
}

export { auth };
export default app;
