import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../contexts/AuthContext";

export default function HomeScreen() {
  const { user, logout } = useAuth(); // Récupérer l'utilisateur et la fonction logout
  const router = useRouter();

  // Afficher le vrai nom de l'utilisateur
  const displayName = user?.displayName || "Utilisateur";

  // Fonction de déconnexion
  const handleLogout = () => {
    Alert.alert(
      "Déconnexion",
      "Voulez-vous vraiment vous déconnecter ?",
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Se déconnecter",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();
              router.replace("/login");
            } catch (error: any) {
              Alert.alert("Erreur", error.message);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >

        {/* Carte Bonjour */}
        <View style={styles.cardTop}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Bonjour,</Text>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.subtitle}>
              Qu'est qu'on apprend aujourd'hui ?
            </Text>
          </View>

          <View style={{ flexDirection: "row", gap: 8 }}>
            <View style={styles.notificationCircle}>
              <Ionicons name="notifications" size={18} color="white" />
            </View>

            {/* Bouton de déconnexion */}
            <TouchableOpacity style={styles.notificationCircle} onPress={handleLogout}>
              <Ionicons name="log-out-outline" size={18} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Mes cours */}
        <TouchableOpacity 
          style={styles.card} 
          activeOpacity={0.8} 
          onPress={() => router.navigate('/cours')}
        >
          <Text style={styles.cardTitle}>Mes cours</Text>
          <Image source={require("../../assets/images/Books.png")} style={styles.cardImage} />
        </TouchableOpacity>

        {/* Défi */}
        <TouchableOpacity 
          style={styles.card} 
          activeOpacity={0.8} 
          onPress={() => router.push('/cours/6')}
        >
          <Text style={styles.cardTitle}>Défi et revisions</Text>
          <Image source={require("../../assets/images/trophy.png")} style={styles.cardImage} />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F57C00",
  },

  scrollContent: {
    padding: 20,
    paddingBottom: 90,
  },

  cardTop: {
    backgroundColor: "#0F9D58",
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  notificationCircle: {
    width: 35,
    height: 35,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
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
  },

  card: {
    backgroundColor: "#0F9D58",
    width: "100%",
    height: 160,
    borderRadius: 20,
    padding: 25,
    marginTop: 25,
    overflow: "hidden",
  },

  cardTitle: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    zIndex: 1,
  },

  cardImage: {
    position: "absolute",
    right: 10,
    bottom: 5,
    width: 130,
    height: 130,
    resizeMode: "contain",
  },
});
