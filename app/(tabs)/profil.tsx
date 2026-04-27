import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useAuth } from "../../contexts/AuthContext";
import { useProgress } from "../../contexts/ProgressContext";

export default function ProfilScreen() {
    const { user, logout } = useAuth();
    const { completedLessons, userScore } = useProgress();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await logout();
            router.replace('/login');
        } catch (error) {
            Alert.alert("Erreur", "Impossible de se déconnecter.");
        }
    };

    const menuItems = [
        { id: "1", title: "Paramètres du compte", icon: "settings", color: "#F58220" },
        { id: "2", title: "Notifications", icon: "notifications", color: "#F58220" },
        { id: "3", title: "Déconnexion", icon: "log-out", color: "#E74C3C" },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* En-tête / Carte Profil */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person-circle" size={80} color="white" />
                    </View>
                    <Text style={styles.userName}>{user?.displayName || "Utilisateur"}</Text>
                    <Text style={styles.userEmail}>{user?.email || "utilisateur@email.com"}</Text>
                    
                    {/* Statistiques rapides */}
                    <View style={styles.statsContainer}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{completedLessons.length}</Text>
                            <Text style={styles.statLabel}>Cours</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>{userScore}</Text>
                            <Text style={styles.statLabel}>Points</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>Niv {Math.floor(userScore / 100) + 1}</Text>
                            <Text style={styles.statLabel}>Rang</Text>
                        </View>
                    </View>
                </View>

                {/* Liste des options du menu */}
                <View style={styles.menuContainer}>
                    {menuItems.map((item, index) => (
                        <TouchableOpacity 
                            key={item.id} 
                            style={[
                                styles.menuItem,
                                index === menuItems.length - 1 && { borderBottomWidth: 0 }
                            ]} 
                            activeOpacity={0.7}
                            onPress={item.id === "3" ? handleLogout : undefined}
                        >
                            <View style={[styles.iconContainer, { backgroundColor: item.color + "15" }]}>
                                <Ionicons name={item.icon as any} size={22} color={item.color} />
                            </View>
                            <Text style={[
                                styles.menuItemText,
                                item.id === "5" && { color: "#E74C3C" }
                            ]}>{item.title}</Text>
                            <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />
                        </TouchableOpacity>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F7", // Couleur de fond claire
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 100, // Important pour ne pas cacher le contenu sous la TabBar
    },
    profileCard: {
        backgroundColor: "#F58220", // Orange vibrant
        width: "100%",
        borderRadius: 20,
        padding: 25,
        alignItems: "center",
        marginBottom: 25,
        elevation: 4, // Ombre sur Android
        shadowColor: "#000", // Ombre sur iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 6,
    },
    avatarContainer: {
        marginBottom: 10,
        backgroundColor: "rgba(255,255,255,0.2)",
        borderRadius: 50,
        padding: 5,
    },
    userName: {
        color: "white",
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 5,
    },
    userEmail: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 14,
        marginBottom: 20,
    },
    statsContainer: {
        flexDirection: "row",
        width: "100%",
        justifyContent: "space-between",
        backgroundColor: "rgba(255,255,255,0.2)",
        borderRadius: 15,
        paddingVertical: 15,
        paddingHorizontal: 15,
    },
    statItem: {
        flex: 1,
        alignItems: "center",
    },
    statValue: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 4,
    },
    statLabel: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 12,
    },
    statDivider: {
        width: 1,
        backgroundColor: "rgba(255,255,255,0.3)",
        height: "100%",
    },
    menuContainer: {
        backgroundColor: "white",
        borderRadius: 20,
        padding: 10,
        elevation: 3,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 15,
        paddingHorizontal: 10,
        borderBottomWidth: 1,
        borderBottomColor: "#F1F5F9",
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        marginRight: 15,
    },
    menuItemText: {
        flex: 1,
        fontSize: 16,
        color: "#334155",
        fontWeight: "500",
    },
});
