import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React from "react";
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COURS_DATA } from "../../data/coursData";
import { useProgress } from "../../contexts/ProgressContext";

const { width } = Dimensions.get("window");
// Largeur d'une carte : 2 colonnes avec marges
const cardWidth = (width - 60) / 2;

// ─── Map des images locales ────────────────────────────────────
// expo-router ne peut pas faire require() dynamique, donc on
// prépare un dictionnaire avec toutes les images à l'avance.
const IMAGES: Record<string, any> = {
    chap:    require("../../assets/images/chap.png"),
    loupe:   require("../../assets/images/loupe.png"),
    "idée":  require("../../assets/images/idée.png"),
    main:    require("../../assets/images/main.png"),
    crayon:  require("../../assets/images/crayon.png"),
    trophy:  require("../../assets/images/trophy.png"),
};

// ─── Badge de niveau ──────────────────────────────────────────
const NIVEAU_COLORS: Record<string, string> = {
    Débutant:      "#00A651",
    Intermédiaire: "#F58220",
    Avancé:        "#E74C3C",
};

export default function CoursScreen() {
    const router = useRouter();
    const { completedLessons } = useProgress();

    // Calcul global de l'avancement
    const totalLeçons = COURS_DATA.reduce((sum, c) => sum + c.totalLeçons, 0);
    const leçonsComplétées = COURS_DATA.reduce(
        (sum, c) => sum + c.leçons.filter((l) => completedLessons.includes(l.id)).length,
        0
    );
    const progressPercent = Math.round((leçonsComplétées / Math.max(totalLeçons, 1)) * 100);

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* ── Hero Card ── */}
                <View style={styles.heroCard}>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.heroTitle}>Mes cours</Text>
                        <Text style={styles.heroSubtitle}>
                            Apprenez le baoulé, étape par étape
                        </Text>

                        {/* Barre de progression globale */}
                        <View style={styles.progressContainer}>
                            <View style={styles.progressBar}>
                                <View
                                    style={[
                                        styles.progressFill,
                                        { width: `${progressPercent}%` },
                                    ]}
                                />
                            </View>
                            <Text style={styles.progressLabel}>
                                {leçonsComplétées}/{totalLeçons} leçons · {progressPercent}%
                            </Text>
                        </View>
                    </View>
                    <Image
                        source={require("../../assets/images/Books.png")}
                        style={styles.heroImage}
                    />
                </View>

                {/* ── Grille des cours ── */}
                <Text style={styles.sectionTitle}>Choisissez un thème</Text>
                <View style={styles.gridContainer}>
                    {COURS_DATA.map((cours) => {
                        // Nombre de leçons complétées dans ce cours
                        const done = cours.leçons.filter((l) => completedLessons.includes(l.id)).length;
                        const pct = Math.round((done / Math.max(cours.totalLeçons, 1)) * 100);

                        return (
                            <TouchableOpacity
                                key={cours.id}
                                style={[styles.gridCard, { backgroundColor: cours.couleur }]}
                                activeOpacity={0.85}
                                // Navigation vers la page de détail du cours
                                onPress={() =>
                                    router.push({
                                        pathname: "/cours/[id]",
                                        params: { id: cours.id },
                                    } as any)
                                }
                            >
                                {/* Badge niveau */}
                                <View style={styles.niveauBadge}>
                                    <Text style={styles.niveauBadgeText}>{cours.niveau}</Text>
                                </View>

                                {/* Titre du cours */}
                                <Text style={styles.cardTitle}>{cours.titre}</Text>

                                {/* Nombre de leçons */}
                                <View style={styles.leçonInfo}>
                                    <Ionicons name="book-outline" size={12} color="rgba(255,255,255,0.8)" />
                                    <Text style={styles.leçonInfoText}>
                                        {cours.totalLeçons} leçons
                                    </Text>
                                </View>

                                {/* Mini barre de progression */}
                                <View style={styles.miniProgressBar}>
                                    <View
                                        style={[
                                            styles.miniProgressFill,
                                            { width: `${pct}%` },
                                        ]}
                                    />
                                </View>

                                {/* Image décorative */}
                                <Image
                                    source={IMAGES[cours.imageKey]}
                                    style={styles.cardImageIcon}
                                />
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F5F5F7",
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 100,
    },

    // ── Hero ──
    heroCard: {
        backgroundColor: "#F58220",
        width: "100%",
        borderRadius: 22,
        padding: 22,
        marginBottom: 25,
        flexDirection: "row",
        alignItems: "center",
        overflow: "hidden",
        elevation: 5,
        shadowColor: "#F58220",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    heroTitle: {
        color: "white",
        fontSize: 26,
        fontWeight: "800",
    },
    heroSubtitle: {
        color: "rgba(255,255,255,0.85)",
        fontSize: 13,
        marginTop: 4,
        marginBottom: 14,
    },
    heroImage: {
        width: 120,
        height: 120,
        resizeMode: "contain",
        marginLeft: 10,
    },
    progressContainer: {
        gap: 6,
    },
    progressBar: {
        height: 7,
        backgroundColor: "rgba(255,255,255,0.35)",
        borderRadius: 10,
        overflow: "hidden",
        width: "90%",
    },
    progressFill: {
        height: "100%",
        backgroundColor: "white",
        borderRadius: 10,
    },
    progressLabel: {
        color: "rgba(255,255,255,0.9)",
        fontSize: 11,
        fontWeight: "600",
    },

    // ── Section titre ──
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#1E293B",
        marginBottom: 16,
    },

    // ── Grille ──
    gridContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 15,
    },
    gridCard: {
        width: cardWidth,
        minHeight: 168,
        borderRadius: 22,
        padding: 15,
        overflow: "hidden",
        elevation: 4,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
    },
    niveauBadge: {
        alignSelf: "flex-start",
        backgroundColor: "rgba(255,255,255,0.25)",
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 20,
        marginBottom: 8,
    },
    niveauBadgeText: {
        color: "white",
        fontSize: 9,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    cardTitle: {
        color: "white",
        fontSize: 13,
        fontWeight: "800",
        lineHeight: 18,
        flex: 1,
    },
    leçonInfo: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        marginTop: 6,
    },
    leçonInfoText: {
        color: "rgba(255,255,255,0.8)",
        fontSize: 11,
    },
    miniProgressBar: {
        height: 4,
        backgroundColor: "rgba(255,255,255,0.3)",
        borderRadius: 4,
        marginTop: 8,
        overflow: "hidden",
    },
    miniProgressFill: {
        height: "100%",
        backgroundColor: "white",
        borderRadius: 4,
    },
    cardImageIcon: {
        position: "absolute",
        right: 6,
        bottom: 8,
        width: 64,
        height: 64,
        resizeMode: "contain",
        opacity: 0.85,
    },
});
