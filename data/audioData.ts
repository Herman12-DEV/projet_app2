// ============================================================
// DONNÉES AUDIO : Expressions en baoulé
// Chaque objet représente une expression avec sa catégorie,
// sa traduction, et l'URI vers le fichier audio (ici simulé).
// ============================================================

export type AudioCategory = "Salutations" | "Famille" | "Nourriture" | "Chiffres" | "Émotions" | "Voyage";

export interface AudioExpression {
    id: string;
    baoulé: string;       // L'expression en baoulé
    français: string;     // La traduction en français
    phonétique: string;   // La prononciation (écriture phonétique)
    catégorie: AudioCategory;
    couleur: string;      // Couleur associée à la carte
    audio: any;  // En production : URI vers le fichier .mp3
}

export const AUDIO_CATEGORIES: { label: AudioCategory; icon: string; couleur: string }[] = [
    { label: "Salutations", icon: "hand-right", couleur: "#F58220" },
    { label: "Famille", icon: "people", couleur: "#00A651" },
    { label: "Nourriture", icon: "restaurant", couleur: "#E74C3C" },
    { label: "Chiffres", icon: "calculator", couleur: "#9B59B6" },
    { label: "Émotions", icon: "happy", couleur: "#3498DB" },
    { label: "Voyage", icon: "airplane", couleur: "#1ABC9C" },
];

export const AUDIO_EXPRESSIONS: AudioExpression[] = [
    // ─── Salutations ───────────────────────────────────────────
    {
        id: "a1",
        baoulé: "FAUT DONNER PAPIER LA AUX GENS",
        français: "FAUT DONNER PAPIER LA AUX GENS",
        phonétique: "mou-in",
        catégorie: "Salutations",
        couleur: "#F58220",
        audio: require("../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav"),
    },
    {
        id: "a2",
        baoulé: "I fɛ",
        français: "FAUT PAS REVEILLER LES GENS",
        phonétique: "i-fɛ",
        catégorie: "Salutations",
        couleur: "#F58220",
        audio: require("../assets/audio/FAUT_PAS_REVEILLER_LES_GENS.wav"),
    },
    {
        id: "a3",
        baoulé: "N'dié",
        français: "Merci",
        phonétique: "n-dié",
        catégorie: "Salutations",
        couleur: "#F58220",
        audio: require("../assets/audio/FAUT_PAS_REVEILLER_LES_GENS.wav"),
    },
    {
        id: "a4",
        baoulé: "Anwanwi",
        français: "Au revoir",
        phonétique: "an-wan-wi",
        catégorie: "Salutations",
        couleur: "#F58220",
        audio: require("../assets/audio/FAUT_PAS_REVEILLER_LES_GENS.wav"),
    },
    {
        id: "a5",
        baoulé: "Yako",
        français: "Bienvenue / Courage",
        phonétique: "ya-ko",
        catégorie: "Salutations",
        couleur: "#F58220",
        audio: require("../assets/audio/FAUT_PAS_REVEILLER_LES_GENS.wav"),
    },

    // ─── Famille ───────────────────────────────────────────────
    {
        id: "b1",
        baoulé: "Baoulé bia",
        français: "Père",
        phonétique: "bau-lé bia",
        catégorie: "Famille",
        couleur: "#00A651",
    },
    {
        id: "b2",
        baoulé: "Ninmoin",
        français: "Mère",
        phonétique: "nin-moin",
        catégorie: "Famille",
        couleur: "#00A651",
    },
    {
        id: "b3",
        baoulé: "Wawa",
        français: "Enfant / Fils",
        phonétique: "wa-wa",
        catégorie: "Famille",
        couleur: "#00A651",
    },
    {
        id: "b4",
        baoulé: "Nana",
        français: "Grand-mère / Ancêtre",
        phonétique: "na-na",
        catégorie: "Famille",
        couleur: "#00A651",
    },
    {
        id: "b5",
        baoulé: "Kôkô",
        français: "Frère aîné",
        phonétique: "kô-kô",
        catégorie: "Famille",
        couleur: "#00A651",
    },

    // ─── Nourriture ────────────────────────────────────────────
    {
        id: "c1",
        baoulé: "Anwan",
        français: "Eau",
        phonétique: "an-wan",
        catégorie: "Nourriture",
        couleur: "#E74C3C",
    },
    {
        id: "c2",
        baoulé: "Ñaman",
        français: "Viande",
        phonétique: "nya-man",
        catégorie: "Nourriture",
        couleur: "#E74C3C",
    },
    {
        id: "c3",
        baoulé: "Kpân",
        français: "Igname",
        phonétique: "kpan",
        catégorie: "Nourriture",
        couleur: "#E74C3C",
    },
    {
        id: "c4",
        baoulé: "Aloko",
        français: "Alloco (banane plantain frite)",
        phonétique: "a-lo-ko",
        catégorie: "Nourriture",
        couleur: "#E74C3C",
    },
    {
        id: "c5",
        baoulé: "Foufou",
        français: "Foutou (plat traditionnel)",
        phonétique: "fou-fou",
        catégorie: "Nourriture",
        couleur: "#E74C3C",
    },

    // ─── Chiffres ──────────────────────────────────────────────
    {
        id: "d1",
        baoulé: "Kun",
        français: "Un (1)",
        phonétique: "koun",
        catégorie: "Chiffres",
        couleur: "#9B59B6",
    },
    {
        id: "d2",
        baoulé: "Nyo",
        français: "Deux (2)",
        phonétique: "nyo",
        catégorie: "Chiffres",
        couleur: "#9B59B6",
    },
    {
        id: "d3",
        baoulé: "Sa",
        français: "Trois (3)",
        phonétique: "sa",
        catégorie: "Chiffres",
        couleur: "#9B59B6",
    },
    {
        id: "d4",
        baoulé: "Nɲɔ",
        français: "Quatre (4)",
        phonétique: "n-nyo",
        catégorie: "Chiffres",
        couleur: "#9B59B6",
    },
    {
        id: "d5",
        baoulé: "Nɲun",
        français: "Cinq (5)",
        phonétique: "n-nyoun",
        catégorie: "Chiffres",
        couleur: "#9B59B6",
    },

    // ─── Émotions ──────────────────────────────────────────────
    {
        id: "e1",
        baoulé: "Mɛni",
        français: "Je suis heureux / heureuse",
        phonétique: "mɛ-ni",
        catégorie: "Émotions",
        couleur: "#3498DB",
    },
    {
        id: "e2",
        baoulé: "N kplin",
        français: "J'ai peur",
        phonétique: "n-kplin",
        catégorie: "Émotions",
        couleur: "#3498DB",
    },
    {
        id: "e3",
        baoulé: "N wlɔ",
        français: "Je suis fatigué(e)",
        phonétique: "n-wlo",
        catégorie: "Émotions",
        couleur: "#3498DB",
    },
    {
        id: "e4",
        baoulé: "N tra",
        français: "Je veux / Je désire",
        phonétique: "n-tra",
        catégorie: "Émotions",
        couleur: "#3498DB",
    },
    {
        id: "e5",
        baoulé: "N kɔ bɔ",
        français: "Je suis en colère",
        phonétique: "n-ko-bo",
        catégorie: "Émotions",
        couleur: "#3498DB",
    },

    // ─── Voyage ────────────────────────────────────────────────
    {
        id: "f1",
        baoulé: "Suanlɛ",
        français: "Chemin / Route",
        phonétique: "souan-lɛ",
        catégorie: "Voyage",
        couleur: "#1ABC9C",
    },
    {
        id: "f2",
        baoulé: "Kɔ blé",
        français: "Aller et revenir",
        phonétique: "ko-blé",
        catégorie: "Voyage",
        couleur: "#1ABC9C",
    },
    {
        id: "f3",
        baoulé: "Afué",
        français: "Village / Brousse",
        phonétique: "a-foué",
        catégorie: "Voyage",
        couleur: "#1ABC9C",
    },
    {
        id: "f4",
        baoulé: "Bɔn mɔ",
        français: "Arrêt de bus",
        phonétique: "bo-mo",
        catégorie: "Voyage",
        couleur: "#1ABC9C",
    },
    {
        id: "f5",
        baoulé: "Adjamlɛ",
        français: "Marché",
        phonétique: "ad-jam-lɛ",
        catégorie: "Voyage",
        couleur: "#1ABC9C",
    },
];
