import { Ionicons } from "@expo/vector-icons";
import { Audio } from "expo-av";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    Animated,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COURS_DATA, ExpressionAudio, Leçon } from "../../data/coursData";
import { MOTS_ÉCOUTE, MotÉcoute, QUIZ_QUESTIONS, QuizQuestion } from "../../data/defisData";
import { useProgress } from "../../contexts/ProgressContext";

const AUDIO_1 = require("../../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav");
const AUDIO_2 = require("../../assets/audio/FAUT_PAS_REVEILLER_LES_GENS.wav");



// ═════════════════════════════════════════════════════════════
// SECTION 1 — MODE AUDIO (thèmes 1 à 5)
// ═════════════════════════════════════════════════════════════

// ── Bouton d'écoute avec animation de pulsation ──────────────
function BoutonÉcoute({
    isPlaying,
    couleur,
    onPress,
}: {
    isPlaying: boolean;
    couleur: string;
    onPress: () => void;
}) {
    const pulse = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        if (isPlaying) {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(pulse, { toValue: 1.3, duration: 380, useNativeDriver: true }),
                    Animated.timing(pulse, { toValue: 1, duration: 380, useNativeDriver: true }),
                ])
            ).start();
        } else {
            pulse.stopAnimation();
            pulse.setValue(1);
        }
    }, [isPlaying]);

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            style={[
                styles.écouteBouton,
                { backgroundColor: isPlaying ? couleur : couleur + "20" },
            ]}
        >
            <Animated.View style={{ transform: [{ scale: pulse }] }}>
                <Ionicons
                    name={isPlaying ? "stop-circle" : "play-circle"}
                    size={28}
                    color={isPlaying ? "white" : couleur}
                />
            </Animated.View>
        </TouchableOpacity>
    );
}

// ── Carte d'expression audio ──────────────────────────────────
function CarteExpression({
    expr,
    couleur,
    playingId,
    onPlay,
}: {
    expr: ExpressionAudio;
    couleur: string;
    playingId: string | null;
    onPlay: (id: string) => void;
}) {
    const isPlaying = playingId === expr.id;

    return (
        <View style={[styles.carteExpr, { borderLeftColor: couleur }]}>
            <View style={{ flex: 1 }}>
                <Text style={styles.baouléTexte}>{expr.baoulé}</Text>
                <Text style={styles.phonétiqueTexte}>[ {expr.phonétique} ]</Text>
                <Text style={styles.françaisTexte}>{expr.français}</Text>
            </View>
            <BoutonÉcoute
                isPlaying={isPlaying}
                couleur={couleur}
                onPress={() => onPlay(expr.id)}
            />
        </View>
    );
}

// ── Leçon en mode audio (accordéon) ──────────────────────────
function LeçonAudio({
    leçon,
    index,
    couleur,
}: {
    leçon: Leçon;
    index: number;
    couleur: string;
}) {
    const { completedLessons, markLessonComplete } = useProgress();
    const isCompleted = completedLessons.includes(leçon.id);
    const [expanded, setExpanded] = useState(false);
    const [playingId, setPlayingId] = useState<string | null>(null);
    const [sound, setSound] = useState<Audio.Sound | null>(null);

    const handlePlay = useCallback(async (id: string) => {
        if (sound) {
            await sound.unloadAsync();
            setSound(null);
        }
        if (playingId === id) { setPlayingId(null); return; }
        setPlayingId(id);

        try {
            const fileToPlay = Math.random() > 0.5 ? AUDIO_1 : AUDIO_2;
            const { sound: newSound } = await Audio.Sound.createAsync(fileToPlay);
            setSound(newSound);

            newSound.setOnPlaybackStatusUpdate((status) => {
                if (status.isLoaded && status.didJustFinish) {
                    setPlayingId(null);
                    newSound.unloadAsync();
                }
            });
            await newSound.playAsync();
        } catch (error) {
            console.error("Audio play error", error);
            setPlayingId(null);
        }
    }, [playingId, sound]);

    useEffect(() => {
        return sound ? () => { sound.unloadAsync(); } : undefined;
    }, [sound]);

    return (
        <View style={[styles.leçonCard, isCompleted && { borderLeftColor: couleur, borderLeftWidth: 4 }]}>
            {/* En-tête cliquable */}
            <TouchableOpacity
                style={styles.leçonHeader}
                onPress={() => setExpanded(p => !p)}
                activeOpacity={0.8}
            >
                <View style={[styles.leçonBullet, { backgroundColor: isCompleted ? couleur : "#E2E8F0" }]}>
                    {isCompleted
                        ? <Ionicons name="checkmark" size={14} color="white" />
                        : <Text style={styles.bulletTexte}>{index + 1}</Text>
                    }
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                    <Text style={styles.leçonTitre}>{leçon.titre}</Text>
                    <View style={styles.leçonMeta}>
                         <Ionicons name="headset-outline" size={12} color="#94A3B8" />
                        <Text style={styles.metaTexte}>{leçon.expressions.length} expressions · {leçon.durée} min</Text>
                    </View>
                </View>
                <Ionicons name={expanded ? "chevron-up" : "chevron-down"} size={18} color="#94A3B8" />
            </TouchableOpacity>

            {/* Contenu dépliable */}
            {expanded && (
                <View style={styles.leçonContenu}>
                    {/* Description + astuce */}
                    <View style={styles.descriptionBloc}>
                        <Text style={styles.descriptionTexte}>{leçon.description}</Text>
                    </View>
                    <View style={styles.astuceBloc}>
                        <Ionicons name="flash" size={14} color="#F58220" />
                        <Text style={styles.astuceTexte}>{leçon.astuce}</Text>
                    </View>

                    {/* Liste des expressions */}
                    <Text style={styles.expressionsTitre}>Expressions à écouter</Text>
                    {leçon.expressions.map((expr: ExpressionAudio) => (
                        <CarteExpression
                            key={expr.id}
                            expr={expr}
                            couleur={couleur}
                            playingId={playingId}
                            onPlay={handlePlay}
                        />
                    ))}

                    {/* Bouton terminer */}
                    {!isCompleted && (
                        <TouchableOpacity style={[styles.terminerBtn, { backgroundColor: couleur }]} activeOpacity={0.85} onPress={() => { markLessonComplete(leçon.id); setExpanded(false); }}>
                            <Ionicons name="checkmark-circle" size={18} color="white" />
                            <Text style={styles.terminerTexte}>Marquer comme terminée</Text>
                        </TouchableOpacity>
                    )}
                </View>
            )}
        </View>
    );
}

// ═════════════════════════════════════════════════════════════
// SECTION 2 — MODE DÉFIS : Quiz + Jeu d'écoute (cours 6)
// ═════════════════════════════════════════════════════════════

function ModeQuiz() {
    const { addScore } = useProgress();
    const [index, setIndex] = useState(0);
    const [réponseChoisie, setRéponseChoisie] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [terminé, setTerminé] = useState(false);

    // Mélange aléatoire des questions au démarrage (seulement 10 sur 12)
    const [questions] = useState<QuizQuestion[]>(() =>
        [...QUIZ_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, 10)
    );

    const question = questions[index];
    const répondreSurchargé = (optionIdx: number) => {
        if (réponseChoisie !== null) return;
        setRéponseChoisie(optionIdx);
        if (optionIdx === question.bonneRéponse) {
            setScore(s => s + 1);
            addScore(10);
        }
    };

    const suivant = () => {
        if (index + 1 >= questions.length) { setTerminé(true); return; }
        setIndex(i => i + 1);
        setRéponseChoisie(null);
    };

    const recommencer = () => { setIndex(0); setRéponseChoisie(null); setScore(0); setTerminé(false); };

    // ── Écran résultat ──
    if (terminé) {
        const pct = Math.round((score / questions.length) * 100);
        const mention = pct >= 80 ? "🏆 Excellent !" : pct >= 60 ? "👍 Bien !" : "💪 Continue !";
        return (
            <View style={styles.résultatBox}>
                <Text style={styles.résultatEmoji}>{mention}</Text>
                <Text style={styles.résultatScore}>{score} / {questions.length}</Text>
                <Text style={styles.résultatPct}>{pct}% de bonnes réponses</Text>
                <View style={styles.résultatBarreFond}>
                    <View style={[styles.résultatBarreFill, { width: `${pct}%`, backgroundColor: pct >= 60 ? "#1ABC9C" : "#E74C3C" }]} />
                </View>
                <TouchableOpacity style={styles.recommencerBtn} onPress={recommencer}>
                    <Ionicons name="refresh" size={18} color="white" />
                    <Text style={styles.recommencerTexte}>Recommencer</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // ── Question ──
    return (
        <View style={styles.quizBox}>
            {/* Progression */}
            <View style={styles.quizProgression}>
                <Text style={styles.quizProgressLabel}>Question {index + 1} / {questions.length}</Text>
                <View style={styles.quizProgressBarre}>
                    <View style={[styles.quizProgressFill, { width: `${((index + 1) / questions.length) * 100}%` }]} />
                </View>
            </View>

            {/* Badge catégorie */}
            <View style={styles.catégorieBadge}>
                <Text style={styles.catégorieTexte}>{question.catégorie}</Text>
            </View>

            {/* Mot baoulé mis en avant (si présent) */}
            {question.baoulé && question.baoulé !== "?" && (
                <View style={styles.motMisEnAvant}>
                    <Text style={styles.motBaouléQuiz}>{question.baoulé}</Text>
                    {question.phonétique && (
                        <Text style={styles.motPhonétiqueQuiz}>[ {question.phonétique} ]</Text>
                    )}
                </View>
            )}

            {/* Question */}
            <Text style={styles.questionTexte}>{question.question}</Text>

            {/* Options */}
            <View style={styles.optionsGrid}>
                {question.options.map((opt: string, i: number) => {
                    let bg = "white";
                    let borderColor = "#E2E8F0";
                    let textColor = "#334155";

                    if (réponseChoisie !== null) {
                        if (i === question.bonneRéponse) { bg = "#D1FAE5"; borderColor = "#10B981"; textColor = "#065F46"; }
                        else if (i === réponseChoisie) { bg = "#FEE2E2"; borderColor = "#EF4444"; textColor = "#991B1B"; }
                    }

                    return (
                        <TouchableOpacity
                            key={i}
                            style={[styles.optionBtn, { backgroundColor: bg, borderColor }]}
                            onPress={() => répondreSurchargé(i)}
                            activeOpacity={réponseChoisie !== null ? 1 : 0.75}
                        >
                            <Text style={[styles.optionLettre, { color: borderColor }]}>
                                {["A", "B", "C", "D"][i]}
                            </Text>
                            <Text style={[styles.optionTexte, { color: textColor }]}>{opt}</Text>
                            {réponseChoisie !== null && i === question.bonneRéponse && (
                                <Ionicons name="checkmark-circle" size={18} color="#10B981" />
                            )}
                            {réponseChoisie === i && i !== question.bonneRéponse && (
                                <Ionicons name="close-circle" size={18} color="#EF4444" />
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>

            {/* Explication (après réponse) */}
            {réponseChoisie !== null && (
                <View style={styles.explicationBloc}>
                    <Ionicons
                        name={réponseChoisie === question.bonneRéponse ? "bulb" : "information-circle"}
                        size={16}
                        color={réponseChoisie === question.bonneRéponse ? "#10B981" : "#F59E0B"}
                    />
                    <Text style={styles.explicationTexte}>{question.explication}</Text>
                </View>
            )}

            {/* Bouton suivant */}
            {réponseChoisie !== null && (
                <TouchableOpacity style={styles.suivantBtn} onPress={suivant}>
                    <Text style={styles.suivantTexte}>
                        {index + 1 >= questions.length ? "Voir mes résultats" : "Question suivante"}
                    </Text>
                    <Ionicons name="arrow-forward" size={18} color="white" />
                </TouchableOpacity>
            )}
        </View>
    );
}

function JeuÉcoute() {
    const { addScore } = useProgress();
    const [index, setIndex] = useState(0);
    const [playingId, setPlayingId] = useState<string | null>(null);
    const [sound, setSound] = useState<Audio.Sound | null>(null);
    const [réponseChoisie, setRéponseChoisie] = useState<number | null>(null);
    const [score, setScore] = useState(0);
    const [terminé, setTerminé] = useState(false);

    const [mots] = useState<MotÉcoute[]>(() =>
        [...MOTS_ÉCOUTE].sort(() => Math.random() - 0.5)
    );

    const mot = mots[index];

    const écouterMot = async () => {
        if (sound) {
            await sound.unloadAsync();
            setSound(null);
        }
        if (playingId === mot.id) { setPlayingId(null); return; }
        setPlayingId(mot.id);

        try {
            const fileToPlay = Math.random() > 0.5 ? AUDIO_1 : AUDIO_2;
            const { sound: newSound } = await Audio.Sound.createAsync(fileToPlay);
            setSound(newSound);

            newSound.setOnPlaybackStatusUpdate((status) => {
                if (status.isLoaded && status.didJustFinish) {
                    setPlayingId(null);
                    newSound.unloadAsync();
                }
            });
            await newSound.playAsync();
        } catch (error) {
            console.error("Audio play error", error);
            setPlayingId(null);
        }
    };

    useEffect(() => {
        return sound ? () => { sound.unloadAsync(); } : undefined;
    }, [sound]);

    const choisir = (i: number) => {
        if (réponseChoisie !== null) return;
        setRéponseChoisie(i);
        if (i === mot.bonneRéponse) {
            setScore(s => s + 1);
            addScore(15);
        }
    };

    const suivant = async () => {
        if (sound) { await sound.unloadAsync(); setSound(null); }
        if (index + 1 >= mots.length) { setTerminé(true); return; }
        setIndex(i => i + 1);
        setRéponseChoisie(null);
        setPlayingId(null);
    };

    const recommencer = async () => {
        if (sound) { await sound.unloadAsync(); setSound(null); }
        setIndex(0); setRéponseChoisie(null); setScore(0); setTerminé(false); setPlayingId(null);
    };

    // ── Résultat ──
    if (terminé) {
        const pct = Math.round((score / mots.length) * 100);
        const mention = pct >= 80 ? "🎧 Oreille d'or !" : pct >= 60 ? "👂 Bonne écoute !" : "🔁 Réessaie !";
        return (
            <View style={styles.résultatBox}>
                <Text style={styles.résultatEmoji}>{mention}</Text>
                <Text style={styles.résultatScore}>{score} / {mots.length}</Text>
                <Text style={styles.résultatPct}>{pct}% de bonnes réponses</Text>
                <View style={styles.résultatBarreFond}>
                    <View style={[styles.résultatBarreFill, { width: `${pct}%`, backgroundColor: pct >= 60 ? "#1ABC9C" : "#E74C3C" }]} />
                </View>
                <TouchableOpacity style={styles.recommencerBtn} onPress={recommencer}>
                    <Ionicons name="refresh" size={18} color="white" />
                    <Text style={styles.recommencerTexte}>Recommencer</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const isPlaying = playingId === mot.id;

    return (
        <View style={styles.jeuBox}>
            {/* Progression */}
            <View style={styles.quizProgression}>
                <Text style={styles.quizProgressLabel}>Mot {index + 1} / {mots.length}</Text>
                <View style={styles.quizProgressBarre}>
                    <View style={[styles.quizProgressFill, { width: `${((index + 1) / mots.length) * 100}%`, backgroundColor: "#1ABC9C" }]} />
                </View>
            </View>

            {/* Badge catégorie */}
            <View style={[styles.catégorieBadge, { backgroundColor: "#E8FDF8" }]}>
                <Text style={[styles.catégorieTexte, { color: "#1ABC9C" }]}>{mot.catégorie}</Text>
            </View>

            {/* Zone de lecture audio */}
            <View style={styles.zoneÉcoute}>
                <Text style={styles.instructionÉcoute}>Appuyez pour écouter, puis choisissez la bonne traduction</Text>

                {/* Grand bouton play */}
                <TouchableOpacity style={[styles.grandBoutonPlay, { backgroundColor: isPlaying ? "#1ABC9C" : "#E8FDF8" }]} onPress={écouterMot} activeOpacity={0.85}>
                    <Ionicons name={isPlaying ? "stop-circle" : "headset"} size={48} color={isPlaying ? "white" : "#1ABC9C"} />
                </TouchableOpacity>

                {/* Mot baoulé affiché (avec phonétique) après avoir cliqué ou répondu */}
                {(isPlaying || réponseChoisie !== null) && (
                    <View style={styles.motRévélé}>
                        <Text style={styles.motBaouléJeu}>{mot.baoulé}</Text>
                        <Text style={styles.motPhonétiqueJeu}>[ {mot.phonétique} ]</Text>
                    </View>
                )}
            </View>

            {/* Options */}
            <View style={styles.optionsGrid}>
                {mot.options.map((opt: string, i: number) => {
                    let bg = "white";
                    let borderColor = "#E2E8F0";
                    let textColor = "#334155";

                    if (réponseChoisie !== null) {
                        if (i === mot.bonneRéponse) { bg = "#D1FAE5"; borderColor = "#10B981"; textColor = "#065F46"; }
                        else if (i === réponseChoisie) { bg = "#FEE2E2"; borderColor = "#EF4444"; textColor = "#991B1B"; }
                    }

                    return (
                        <TouchableOpacity
                            key={i}
                            style={[styles.optionBtn, { backgroundColor: bg, borderColor }]}
                            onPress={() => choisir(i)}
                            activeOpacity={réponseChoisie !== null ? 1 : 0.75}
                        >
                            <Text style={[styles.optionLettre, { color: borderColor }]}>
                                {["A", "B", "C", "D"][i]}
                            </Text>
                            <Text style={[styles.optionTexte, { color: textColor }]}>{opt}</Text>
                            {réponseChoisie !== null && i === mot.bonneRéponse && (
                                <Ionicons name="checkmark-circle" size={18} color="#10B981" />
                            )}
                            {réponseChoisie === i && i !== mot.bonneRéponse && (
                                <Ionicons name="close-circle" size={18} color="#EF4444" />
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>

            {réponseChoisie !== null && (
                <TouchableOpacity style={[styles.suivantBtn, { backgroundColor: "#1ABC9C" }]} onPress={suivant}>
                    <Text style={styles.suivantTexte}>
                        {index + 1 >= mots.length ? "Voir mes résultats" : "Mot suivant"}
                    </Text>
                    <Ionicons name="arrow-forward" size={18} color="white" />
                </TouchableOpacity>
            )}
        </View>
    );
}

// ═════════════════════════════════════════════════════════════
// SECTION 3 — ÉCRAN PRINCIPAL (routage entre les deux modes)
// ═════════════════════════════════════════════════════════════
export default function CoursDétailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { completedLessons } = useProgress();

    const cours = COURS_DATA.find(c => c.id === id);
    const [ongletDéfis, setOngletDéfis] = useState<"quiz" | "écoute">("quiz");

    if (!cours) {
        return (
            <SafeAreaView style={styles.container}>
                <Text style={styles.erreurTexte}>Cours introuvable.</Text>
            </SafeAreaView>
        );
    }

    const estDéfis = cours.id === "6";
    const leçonsComplétées = cours.leçons.filter(l => completedLessons.includes(l.id)).length;
    const progressPct = estDéfis ? 0 : Math.round((leçonsComplétées / Math.max(cours.totalLeçons, 1)) * 100);

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: "#F8FAFC" }]}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {/* ── En-tête coloré ── */}
                <View style={[styles.headerCard, { backgroundColor: cours.couleur }]}>
                    <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={22} color="white" />
                    </TouchableOpacity>
                    <View style={styles.headerTop}>
                        <View style={styles.headerIconCircle}>
                            <Ionicons name={cours.icône as any} size={30} color={cours.couleur} />
                        </View>
                        <View style={styles.niveauBadge}>
                            <Text style={styles.niveauTexte}>{cours.niveau}</Text>
                        </View>
                    </View>
                    <Text style={styles.coursTitre}>{cours.titre}</Text>
                    <Text style={styles.coursDescription}>{cours.description}</Text>

                    {!estDéfis && (
                        <View style={styles.progressSection}>
                            <View style={styles.progressBarre}>
                                <View style={[styles.progressFill, { width: `${progressPct}%` }]} />
                            </View>
                            <Text style={styles.progressLabel}>
                                {leçonsComplétées} / {cours.totalLeçons} leçons · {progressPct}%
                            </Text>
                        </View>
                    )}
                </View>

                {/* ── Stats ── */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Ionicons name={estDéfis ? "game-controller" : "book"} size={20} color={cours.couleur} />
                        <Text style={styles.statValue}>{estDéfis ? "2" : cours.totalLeçons}</Text>
                        <Text style={styles.statLabel}>{estDéfis ? "Activités" : "Leçons"}</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="headset" size={20} color={cours.couleur} />
                        <Text style={styles.statValue}>
                            {estDéfis
                                ? `${MOTS_ÉCOUTE.length}`
                                : cours.leçons.reduce((s, l) => s + l.expressions.length, 0)
                            }
                        </Text>
                        <Text style={styles.statLabel}>{estDéfis ? "Sons" : "Expressions"}</Text>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="trophy" size={20} color={cours.couleur} />
                        <Text style={styles.statValue}>{estDéfis ? `${QUIZ_QUESTIONS.length}` : leçonsComplétées}</Text>
                        <Text style={styles.statLabel}>{estDéfis ? "Questions" : "Complétées"}</Text>
                    </View>
                </View>

                {/* ══ MODE DÉFIS ════════════════════════════════════════════ */}
                {estDéfis ? (
                    <View>
                        {/* Sélecteur d'onglet */}
                        <View style={styles.ongletContainer}>
                            <TouchableOpacity
                                style={[styles.onglet, ongletDéfis === "quiz" && styles.ongletActif]}
                                onPress={() => setOngletDéfis("quiz")}
                                activeOpacity={0.8}
                            >
                                <Ionicons
                                    name="help-circle"
                                    size={18}
                                    color={ongletDéfis === "quiz" ? "white" : "#64748B"}
                                />
                                <Text style={[styles.ongletTexte, ongletDéfis === "quiz" && { color: "white" }]}>
                                    Quiz
                                </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.onglet, ongletDéfis === "écoute" && styles.ongletActif]}
                                onPress={() => setOngletDéfis("écoute")}
                                activeOpacity={0.8}
                            >
                                <Ionicons
                                    name="headset"
                                    size={18}
                                    color={ongletDéfis === "écoute" ? "white" : "#64748B"}
                                />
                                <Text style={[styles.ongletTexte, ongletDéfis === "écoute" && { color: "white" }]}>
                                    Jeu d'écoute
                                </Text>
                            </TouchableOpacity>
                        </View>

                        {/* Contenu de l'onglet — la `key` force un remontage complet
                            lors du changement d'onglet, réinitialisant l'état du jeu. */}
                        {ongletDéfis === "quiz"
                            ? <ModeQuiz key="quiz" />
                            : <JeuÉcoute key="écoute" />
                        }
                    </View>
                ) : (
                    /* ══ MODE AUDIO (thèmes 1–5) ══════════════════════════ */
                    <View>
                        <View style={styles.audioInfoBanner}>
                            <Ionicons name="headset" size={18} color={cours.couleur} />
                            <Text style={[styles.audioInfoTexte, { color: cours.couleur }]}>
                                Appuyez sur ▶ pour écouter chaque expression et répétez à voix haute !
                            </Text>
                        </View>
                        <Text style={styles.sectionTitre}>Programme du cours</Text>
                        {cours.leçons.map((leçon, i) => (
                            <LeçonAudio key={leçon.id} leçon={leçon} index={i} couleur={cours.couleur} />
                        ))}
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

// ═════════════════════════════════════════════════════════════
// STYLES
// ═════════════════════════════════════════════════════════════
const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollContent: { paddingBottom: 110 },
    erreurTexte: { textAlign: "center", marginTop: 40, color: "#94A3B8" },

    // ── Header ──
    headerCard: {
        padding: 24, paddingTop: 16,
        borderBottomLeftRadius: 30, borderBottomRightRadius: 30,
        marginBottom: 20,
    },
    backButton: {
        width: 38, height: 38, borderRadius: 19,
        backgroundColor: "rgba(255,255,255,0.25)",
        justifyContent: "center", alignItems: "center", marginBottom: 16,
    },
    headerTop: { flexDirection: "row", alignItems: "center", marginBottom: 14, gap: 12 },
    headerIconCircle: {
        width: 54, height: 54, borderRadius: 27,
        backgroundColor: "white", justifyContent: "center", alignItems: "center",
    },
    niveauBadge: { backgroundColor: "rgba(255,255,255,0.25)", paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20 },
    niveauTexte: { color: "white", fontSize: 12, fontWeight: "700" },
    coursTitre: { color: "white", fontSize: 24, fontWeight: "800", marginBottom: 8 },
    coursDescription: { color: "rgba(255,255,255,0.85)", fontSize: 14, lineHeight: 20, marginBottom: 18 },
    progressSection: { gap: 6 },
    progressBarre: { height: 8, backgroundColor: "rgba(255,255,255,0.35)", borderRadius: 10, overflow: "hidden" },
    progressFill: { height: "100%", backgroundColor: "white", borderRadius: 10 },
    progressLabel: { color: "rgba(255,255,255,0.9)", fontSize: 12, fontWeight: "600" },

    // ── Stats ──
    statsRow: { flexDirection: "row", gap: 12, marginHorizontal: 20, marginBottom: 20 },
    statCard: {
        flex: 1, backgroundColor: "white", borderRadius: 16,
        padding: 14, alignItems: "center", gap: 4,
        elevation: 2, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4,
    },
    statValue: { fontSize: 18, fontWeight: "800", color: "#1E293B" },
    statLabel: { fontSize: 11, color: "#94A3B8" },

    // ── Mode audio ──
    audioInfoBanner: {
        flexDirection: "row", alignItems: "center", gap: 8,
        marginHorizontal: 20, marginBottom: 16,
        backgroundColor: "white", borderRadius: 12, padding: 12,
        elevation: 1, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 3,
    },
    audioInfoTexte: { flex: 1, fontSize: 13, fontWeight: "500", lineHeight: 18 },
    sectionTitre: { fontSize: 18, fontWeight: "700", color: "#1E293B", marginHorizontal: 20, marginBottom: 14 },

    // ── Leçon audio ──
    leçonCard: {
        backgroundColor: "white", marginHorizontal: 20, marginBottom: 12,
        borderRadius: 16, overflow: "hidden",
        elevation: 2, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4,
    },
    leçonHeader: { flexDirection: "row", alignItems: "center", padding: 16 },
    leçonBullet: { width: 32, height: 32, borderRadius: 16, justifyContent: "center", alignItems: "center" },
    bulletTexte: { fontWeight: "700", color: "#64748B", fontSize: 13 },
    leçonTitre: { fontSize: 15, fontWeight: "700", color: "#1E293B" },
    leçonMeta: { flexDirection: "row", alignItems: "center", gap: 4, marginTop: 3 },
    metaTexte: { color: "#94A3B8", fontSize: 12 },
    leçonContenu: { paddingHorizontal: 16, paddingBottom: 16, gap: 10 },

    descriptionBloc: { backgroundColor: "#F8FAFC", borderRadius: 10, padding: 12 },
    descriptionTexte: { color: "#475569", fontSize: 13, lineHeight: 20 },
    astuceBloc: {
        flexDirection: "row", gap: 8, alignItems: "flex-start",
        backgroundColor: "#FFF7ED", borderRadius: 10, padding: 10,
    },
    astuceTexte: { flex: 1, color: "#92400E", fontSize: 12, lineHeight: 18 },

    expressionsTitre: { fontSize: 13, fontWeight: "700", color: "#64748B", marginTop: 4, textTransform: "uppercase", letterSpacing: 0.5 },

    // ── Carte expression ──
    carteExpr: {
        backgroundColor: "white", borderRadius: 12,
        padding: 14, flexDirection: "row", alignItems: "center",
        borderLeftWidth: 4,
        elevation: 1, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 3,
    },
    baouléTexte: { fontSize: 18, fontWeight: "800", color: "#1E293B" },
    phonétiqueTexte: { fontSize: 11, color: "#94A3B8", marginTop: 2, fontStyle: "italic" },
    françaisTexte: { fontSize: 13, color: "#475569", marginTop: 4, fontWeight: "500" },
    écouteBouton: { width: 48, height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center", marginLeft: 12 },

    terminerBtn: {
        flexDirection: "row", alignItems: "center", justifyContent: "center",
        gap: 8, padding: 13, borderRadius: 12, marginTop: 4,
    },
    terminerTexte: { color: "white", fontWeight: "700", fontSize: 14 },

    // ── Onglets défis ──
    ongletContainer: {
        flexDirection: "row", marginHorizontal: 20, marginBottom: 20,
        backgroundColor: "#F1F5F9", borderRadius: 14, padding: 4,
    },
    onglet: {
        flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center",
        gap: 6, paddingVertical: 10, borderRadius: 11,
    },
    ongletActif: { backgroundColor: "#1ABC9C" },
    ongletTexte: { fontWeight: "700", fontSize: 14, color: "#64748B" },

    // ── Quiz ──
    quizBox: { marginHorizontal: 20, gap: 16, marginBottom: 16 },
    quizProgression: { gap: 6 },
    quizProgressLabel: { fontSize: 12, fontWeight: "600", color: "#64748B" },
    quizProgressBarre: { height: 6, backgroundColor: "#E2E8F0", borderRadius: 6, overflow: "hidden" },
    quizProgressFill: { height: "100%", backgroundColor: "#1ABC9C", borderRadius: 6 },

    catégorieBadge: {
        alignSelf: "flex-start", backgroundColor: "#F0FDF4",
        paddingHorizontal: 12, paddingVertical: 5, borderRadius: 20,
    },
    catégorieTexte: { color: "#16A34A", fontSize: 12, fontWeight: "700" },

    motMisEnAvant: {
        backgroundColor: "#1E293B", borderRadius: 16,
        padding: 20, alignItems: "center",
    },
    motBaouléQuiz: { color: "white", fontSize: 28, fontWeight: "900" },
    motPhonétiqueQuiz: { color: "rgba(255,255,255,0.6)", fontSize: 14, marginTop: 4, fontStyle: "italic" },

    questionTexte: { fontSize: 17, fontWeight: "700", color: "#1E293B", lineHeight: 24 },

    optionsGrid: { gap: 10 },
    optionBtn: {
        flexDirection: "row", alignItems: "center", gap: 10,
        borderWidth: 2, borderRadius: 14, padding: 14,
    },
    optionLettre: { fontSize: 14, fontWeight: "800", width: 22 },
    optionTexte: { flex: 1, fontSize: 15, fontWeight: "600" },

    explicationBloc: {
        flexDirection: "row", gap: 8, alignItems: "flex-start",
        backgroundColor: "#FFFBEB", borderRadius: 12, padding: 12,
    },
    explicationTexte: { flex: 1, color: "#92400E", fontSize: 13, lineHeight: 20 },

    suivantBtn: {
        flexDirection: "row", alignItems: "center", justifyContent: "center",
        gap: 8, backgroundColor: "#1ABC9C", padding: 15, borderRadius: 14,
    },
    suivantTexte: { color: "white", fontWeight: "800", fontSize: 15 },

    // ── Résultat ──
    résultatBox: {
        marginHorizontal: 20, gap: 14, alignItems: "center",
        backgroundColor: "white", borderRadius: 24, padding: 28,
        elevation: 4, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 10,
    },
    résultatEmoji: { fontSize: 32 },
    résultatScore: { fontSize: 48, fontWeight: "900", color: "#1E293B" },
    résultatPct: { fontSize: 16, color: "#64748B", fontWeight: "600" },
    résultatBarreFond: { width: "100%", height: 12, backgroundColor: "#E2E8F0", borderRadius: 6, overflow: "hidden" },
    résultatBarreFill: { height: "100%", borderRadius: 6 },
    recommencerBtn: {
        flexDirection: "row", alignItems: "center", gap: 8,
        backgroundColor: "#1ABC9C", paddingHorizontal: 24, paddingVertical: 13, borderRadius: 14,
    },
    recommencerTexte: { color: "white", fontWeight: "800", fontSize: 15 },

    // ── Jeu d'écoute ──
    jeuBox: { marginHorizontal: 20, gap: 16, marginBottom: 16 },
    zoneÉcoute: { backgroundColor: "white", borderRadius: 20, padding: 24, alignItems: "center", gap: 16, elevation: 2, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 6 },
    instructionÉcoute: { fontSize: 13, color: "#64748B", textAlign: "center", lineHeight: 18 },
    grandBoutonPlay: { width: 100, height: 100, borderRadius: 50, justifyContent: "center", alignItems: "center" },
    motRévélé: { alignItems: "center" },
    motBaouléJeu: { fontSize: 26, fontWeight: "900", color: "#1E293B" },
    motPhonétiqueJeu: { fontSize: 13, color: "#94A3B8", fontStyle: "italic", marginTop: 4 },
});
