// ============================================================
// 📁 contexts/AuthContext.tsx
// Ce fichier gère TOUT ce qui concerne l'authentification
// Il fournit les fonctions login, register, logout, loginWithGoogle
// ============================================================

import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { useRouter } from "expo-router";
import {
    GoogleAuthProvider,
    User,
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithCredential,
    getAdditionalUserInfo,
    signInWithEmailAndPassword,
    signOut,
    updateProfile,
} from "firebase/auth";
import React, { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../services/firebase";

// Nécessaire pour que le navigateur se ferme après la connexion Google
WebBrowser.maybeCompleteAuthSession();

// -------------------------------------------------------
// 1. Définir les TYPES (ce que notre contexte contient)
// -------------------------------------------------------

type AuthContextType = {
    // L'utilisateur actuellement connecté (ou null si déconnecté)
    user: User | null;

    // true pendant qu'on vérifie si l'utilisateur est connecté au démarrage
    isLoading: boolean;

    // Les fonctions d'authentification
    login: (email: string, password: string) => Promise<void>;
    register: (nom: string, email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    loginWithGoogle: () => Promise<void>;
};

// -------------------------------------------------------
// 2. Créer le CONTEXTE React
// -------------------------------------------------------

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// -------------------------------------------------------
// 3. Créer le PROVIDER
// -------------------------------------------------------

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // ------ Configuration Google OAuth ------
    // ⚠️ IMPORTANT : Remplacez "VOTRE_WEB_CLIENT_ID" par votre vrai Web Client ID
    // Vous le trouverez dans Google Cloud Console → APIs & Services → Credentials
    const webClientId = "167079723699-hdi9njau159ggka39oocrehrms4acdji.apps.googleusercontent.com";

    const [request, response, promptAsync] = Google.useAuthRequest({
        webClientId: webClientId,
        // On met le webClientId temporairement sur mobile pour empêcher l'application de crasher
        androidClientId: webClientId,
        iosClientId: webClientId,
    });

    // ------ Écouter les changements de connexion ------
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(firebaseUser);
            setIsLoading(false);
        });
        return () => unsubscribe();
    }, []);

    // ------ Écouter la réponse de Google ------
    // Quand l'utilisateur se connecte avec Google, on reçoit un token
    // qu'on utilise pour se connecter à Firebase
    useEffect(() => {
        if (response?.type === "success") {
            const { id_token } = response.params;
            const credential = GoogleAuthProvider.credential(id_token);
            signInWithCredential(auth, credential)
                .then((userCredential) => {
                    const additionalInfo = getAdditionalUserInfo(userCredential);
                    if (additionalInfo?.isNewUser) {
                        router.replace('/bienvenue');
                    } else {
                        router.replace('/(tabs)/home');
                    }
                })
                .catch((error) => {
                    console.error("Erreur connexion Google Firebase:", error);
                });
        }
    }, [response]);

    // ------ Fonction : INSCRIPTION ------
    const register = async (nom: string, email: string, password: string) => {
        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );
            await updateProfile(userCredential.user, { displayName: nom });
        } catch (error: any) {
            throw new Error(getFirebaseErrorMessage(error.code));
        }
    };

    // ------ Fonction : CONNEXION Email/Mot de passe ------
    const login = async (email: string, password: string) => {
        try {
            await signInWithEmailAndPassword(auth, email, password);
        } catch (error: any) {
            throw new Error(getFirebaseErrorMessage(error.code));
        }
    };

    // ------ Fonction : CONNEXION Google ------
    const loginWithGoogle = async () => {
        try {
            // promptAsync() ouvre une page web où l'utilisateur
            // choisit son compte Google
            await promptAsync();
            // La suite est gérée par le useEffect qui écoute 'response'
        } catch (error: any) {
            throw new Error("Erreur lors de la connexion avec Google");
        }
    };

    // ------ Fonction : DÉCONNEXION ------
    const logout = async () => {
        try {
            await signOut(auth);
        } catch (error: any) {
            throw new Error("Erreur lors de la déconnexion");
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                login,
                register,
                logout,
                loginWithGoogle,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

// -------------------------------------------------------
// 4. Hook personnalisé
// -------------------------------------------------------

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth doit être utilisé à l'intérieur de AuthProvider");
    }
    return context;
}

// -------------------------------------------------------
// 5. Traduction des erreurs Firebase
// -------------------------------------------------------

function getFirebaseErrorMessage(errorCode: string): string {
    switch (errorCode) {
        case "auth/email-already-in-use":
            return "Cette adresse email est déjà utilisée par un autre compte.";
        case "auth/invalid-email":
            return "L'adresse email n'est pas valide.";
        case "auth/weak-password":
            return "Le mot de passe doit contenir au moins 6 caractères.";
        case "auth/user-not-found":
            return "Aucun compte ne correspond à cette adresse email.";
        case "auth/wrong-password":
            return "Le mot de passe est incorrect.";
        case "auth/invalid-credential":
            return "Email ou mot de passe incorrect.";
        case "auth/too-many-requests":
            return "Trop de tentatives. Réessayez dans quelques minutes.";
        default:
            return "Une erreur inattendue s'est produite. Réessayez.";
    }
}
