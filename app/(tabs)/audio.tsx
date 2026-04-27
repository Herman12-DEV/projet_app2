import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    Animated,
    FlatList,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
    AUDIO_CATEGORIES,
    AUDIO_EXPRESSIONS,
    AudioCategory,
    AudioExpression,
} from "../../data/audioData";



// ─────────────────────────────────────────────────────────────
// Composant : Carte d'expression audio
// Affiche une expression baoulé avec son bouton de lecture simulée
// ─────────────────────────────────────────────────────────────
function ExpressionCard({
    item,
    isPlaying,
    onPlay,
}: {
    item: AudioExpression;
    isPlaying: boolean;
    onPlay: (id: string) => void;
}) {
    // Animation de pulsation pour l'icône de lecture
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        if (isPlaying) {
            // Lance une animation de pulsation infinie quand en lecture
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulseAnim, {
                        toValue: 1.25,
                        duration: 400,
                        useNativeDriver: true,
                    }),
                    Animated.timing(pulseAnim, {
                        toValue: 1,
                        duration: 400,
                        useNativeDriver: true,
                    }),
                ])
            ).start();
        } else {
            // Arrête et réinitialise
            pulseAnim.stopAnimation();
            pulseAnim.setValue(1);
        }
    }, [isPlaying]);

    return (
        <View style={[styles.expressionCard, { borderLeftColor: item.couleur }]}>
            {/* Texte principal en baoulé */}
            <View style={styles.expressionTexts}>
                <Text style={styles.baouléText}>{item.baoulé}</Text>
                <Text style={styles.phonétiqueText}>[ {item.phonétique} ]</Text>
                <Text style={styles.françaisText}>{item.français}</Text>
            </View>

            {/* Bouton de lecture */}
            <TouchableOpacity
                style={[
                    styles.playButton,
                    { backgroundColor: isPlaying ? item.couleur : item.couleur + "20" },
                ]}
                onPress={() => onPlay(item.id, item.audio)}
                activeOpacity={0.8}
            >
                <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
                    <Ionicons
                        name={isPlaying ? "stop" : "play"}
                        size={22}
                        color={isPlaying ? "white" : item.couleur}
                    />
                </Animated.View>
            </TouchableOpacity>
        </View>
    );
}

// ─────────────────────────────────────────────────────────────
// Écran principal : Audio
// ─────────────────────────────────────────────────────────────
export default function AudioScreen() {
    const [selectedCategory, setSelectedCategory] = useState<AudioCategory>("Salutations");
    const [playingId, setPlayingId] = useState<string | null>(null);
    const [sound, setSound] = useState<Audio.Sound | null>(null);

    // Filtre les expressions selon la catégorie sélectionnée
    const filteredExpressions = AUDIO_EXPRESSIONS.filter(
        (e) => e.catégorie === selectedCategory
    );

    // Couleur active de la catégorie choisie
    const activeCategoryColor =
        AUDIO_CATEGORIES.find((c) => c.label === selectedCategory)?.couleur ?? "#F58220";

    // ── Gestion de la lecture audio via expo-av ──
        const handlePlay = useCallback(
        async (id: string, fichierAudio: any) => { // <--- RÉCUPÈRE LE FICHIER
            
            // Si le mot n'a pas encore de fichier audio, on ne fait rien !
            if (!fichierAudio) {
                alert("Audio en cours de préparation pour ce mot !");
                return;
            }

            // (Nettoyage du son précédent...)
            if (sound) {
                await sound.unloadAsync();
                setSound(null);
            }
            if (playingId === id) {
                setPlayingId(null);
                return;
            }
            setPlayingId(id);

            try {
                // JOUE LE FICHIER PRÉCIS DE CE MOT :
                const { sound: newSound } = await Audio.Sound.createAsync(fichierAudio); 
                setSound(newSound);
                
                newSound.setOnPlaybackStatusUpdate((status) => {
                    if (status.isLoaded && status.didJustFinish) {
                        setPlayingId(null);
                        newSound.unloadAsync();
                    }
                });
                
                await newSound.playAsync();
            } catch (error) {
                console.error("Erreur de lecture :", error);
                setPlayingId(null);
            }
        },
        [playingId, sound]
    );


    // Nettoyage au démontage du composant ou quand sound change
    useEffect(() => {
        return sound ? () => { sound.unloadAsync(); } : undefined;
    }, [sound]);

    return (
        <SafeAreaView style={styles.container}>
            {/* ── En-tête ── */}
            <View style={[styles.heroSection, { backgroundColor: activeCategoryColor }]}>
                <View style={styles.heroContent}>
                    <Ionicons name="headset" size={36} color="white" />
                    <View style={{ marginLeft: 14 }}>
                        <Text style={styles.heroTitle}>Expressions Audio</Text>
                        <Text style={styles.heroSubtitle}>Écoutez et répétez en baoulé</Text>
                    </View>
                </View>
                {/* Badge du nombre total d'expressions */}
                <View style={styles.heroBadge}>
                    <Text style={styles.heroBadgeText}>
                        {filteredExpressions.length} expressions
                    </Text>
                </View>
            </View>

            {/* ── Filtres de catégories (défilable horizontalement) ── */}
            <View style={styles.categoriesWrapper}>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesScrollContent}
                >
                    {AUDIO_CATEGORIES.map((cat) => {
                        const isActive = cat.label === selectedCategory;
                        return (
                            <TouchableOpacity
                                key={cat.label}
                                style={[
                                    styles.categoryChip,
                                    isActive && {
                                        backgroundColor: cat.couleur,
                                        shadowColor: cat.couleur,
                                    },
                                    !isActive && { borderColor: cat.couleur },
                                ]}
                                onPress={() => {
                                    setSelectedCategory(cat.label);
                                    setPlayingId(null);
                                }}
                                activeOpacity={0.8}
                            >
                                <Ionicons
                                    name={cat.icon as any}
                                    size={16}
                                    color={isActive ? "white" : cat.couleur}
                                />
                                <Text
                                    style={[
                                        styles.categoryChipText,
                                        isActive && { color: "white" },
                                        !isActive && { color: cat.couleur },
                                    ]}
                                >
                                    {cat.label}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            {/* ── Info aide ── */}
            <View style={styles.infoBar}>
                <Ionicons name="information-circle" size={16} color="#94A3B8" />
                <Text style={styles.infoText}>
                    Appuyez sur ▶ pour écouter l'expression
                </Text>
            </View>

            {/* ── Liste des expressions ── */}
            <FlatList
                data={filteredExpressions}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                renderItem={({ item }) => (
                    <ExpressionCard
                        item={item}
                        isPlaying={playingId === item.id}
                        onPlay={handlePlay}
                    />
                )}
                // Animation légère à l'apparition de chaque élément
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Aucune expression dans cette catégorie.</Text>
                }
            />
        </SafeAreaView>
    );
}

// ─────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },

    // ── Hero ──
    heroSection: {
        paddingHorizontal: 22,
        paddingTop: 20,
        paddingBottom: 25,
        borderBottomLeftRadius: 28,
        borderBottomRightRadius: 28,
    },
    heroContent: {
        flexDirection: "row",
        alignItems: "center",
    },
    heroTitle: {
        color: "white",
        fontSize: 24,
        fontWeight: "800",
    },
    heroSubtitle: {
        color: "rgba(255,255,255,0.85)",
        fontSize: 13,
        marginTop: 2,
    },
    heroBadge: {
        marginTop: 14,
        alignSelf: "flex-start",
        backgroundColor: "rgba(255,255,255,0.25)",
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 20,
    },
    heroBadgeText: {
        color: "white",
        fontSize: 12,
        fontWeight: "700",
    },

    // ── Catégories ──
    categoriesWrapper: {
        marginTop: 16,
    },
    categoriesScrollContent: {
        paddingHorizontal: 18,
        gap: 10,
    },
    categoryChip: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 50,
        borderWidth: 1.5,
        backgroundColor: "white",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3,
    },
    categoryChipText: {
        fontSize: 13,
        fontWeight: "700",
    },

    // ── Info bar ──
    infoBar: {
        flexDirection: "row",
        alignItems: "center",
        gap: 6,
        marginHorizontal: 20,
        marginTop: 14,
        marginBottom: 4,
    },
    infoText: {
        color: "#94A3B8",
        fontSize: 12,
    },

    // ── Liste ──
    listContent: {
        paddingHorizontal: 18,
        paddingTop: 10,
        paddingBottom: 100,
        gap: 12,
    },
    emptyText: {
        textAlign: "center",
        color: "#94A3B8",
        marginTop: 40,
    },

    // ── Carte expression ──
    expressionCard: {
        backgroundColor: "white",
        borderRadius: 16,
        paddingVertical: 16,
        paddingHorizontal: 18,
        flexDirection: "row",
        alignItems: "center",
        borderLeftWidth: 5,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 3,
    },
    expressionTexts: {
        flex: 1,
    },
    baouléText: {
        fontSize: 20,
        fontWeight: "800",
        color: "#1E293B",
    },
    phonétiqueText: {
        fontSize: 12,
        color: "#94A3B8",
        marginTop: 2,
        fontStyle: "italic",
    },
    françaisText: {
        fontSize: 14,
        color: "#475569",
        marginTop: 5,
        fontWeight: "500",
    },
    playButton: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: "center",
        alignItems: "center",
        marginLeft: 12,
    },
});
