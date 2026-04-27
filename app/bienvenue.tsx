import { useRouter } from 'expo-router';
import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../contexts/AuthContext';

export default function Bienvenue() {
    const router = useRouter();
    const { user } = useAuth(); // Récupérer l'utilisateur connecté

    // Afficher le vrai nom de l'utilisateur, ou "Utilisateur" par défaut
    const displayName = user?.displayName || "Utilisateur";

    return (
        <SafeAreaView style={styles.container}>

            {/* Carte verte */}
            <View style={styles.card}>
                <Text style={styles.title}>Bonjour,</Text>
                <Text style={styles.name}>{displayName}</Text>

                <Text style={styles.subtitle}>
                    Qu'est qu'on apprend aujourd'hui ?
                </Text>
            </View>

            {/* Sélection langue */}
            <Text style={styles.selectText}>Sélectionner une langue</Text>

            <TouchableOpacity style={styles.languageButton}>
                <Text style={styles.languageText}>BAOULE</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.languageButton}>
                <Text style={styles.languageText}>FRANCAIS</Text>
            </TouchableOpacity>

            {/* Bouton ignorer */}
            <TouchableOpacity style={styles.skipButton} onPress={() => router.replace('/(tabs)/home')}>
                <Text style={styles.skipText}>ignorer pour l'instant</Text>
            </TouchableOpacity>

        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F57C00",
        alignItems: "center",
    },

    card: {
        width: "85%",
        backgroundColor: "#2E7D32",
        borderRadius: 20,
        padding: 20,
        marginTop: 40,
    },

    title: {
        color: "white",
        fontSize: 18,
    },

    name: {
        color: "white",
        fontSize: 22,
        fontWeight: "bold",
    },

    subtitle: {
        color: "white",
        marginTop: 10,
        fontSize: 14,
    },

    selectText: {
        marginTop: 40,
        color: "white",
        fontSize: 16,
    },

    languageButton: {
        width: "75%",
        backgroundColor: "white",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
        marginTop: 15,
        elevation: 4,
    },

    languageText: {
        color: "#2E7D32",
        fontWeight: "bold",
    },

    skipButton: {
        position: "absolute",
        bottom: 40,
        backgroundColor: "#2E7D32",
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 10,
    },

    skipText: {
        color: "white",
        fontWeight: "bold",
    },
});
