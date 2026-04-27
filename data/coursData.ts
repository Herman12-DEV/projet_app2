// ============================================================
// DONNÉES DES COURS
// Chaque leçon contient maintenant des `expressions` audio
// que l'apprenant va écouter, répéter et mémoriser.
// ============================================================

export interface ExpressionAudio {
    id: string;
    baoulé: string;
    phonétique: string;
    français: string;
    audio: any;
}

export interface Leçon {
    id: string;
    titre: string;
    durée: string;
    complétée: boolean;
    description: string;       // Courte intro pédagogique
    astuce: string;            // Conseil pratique affiché aux apprenants
    expressions: ExpressionAudio[];
}

export interface Cours {
    id: string;
    titre: string;
    description: string;
    couleur: string;
    couleurSecondaire: string;
    icône: string;
    imageKey: string;
    niveau: "Débutant" | "Intermédiaire" | "Avancé";
    totalLeçons: number;
    leçons: Leçon[];
}

export const COURS_DATA: Cours[] = [
    // ──────────────────────────────────────────────────────────
    // 1. Alphabet Et Présentation
    // ──────────────────────────────────────────────────────────
    {
        id: "1",
        titre: "Alphabet Et Présentation",
        description: "Apprenez les sons fondamentaux du baoulé et présentez-vous avec confiance.",
        couleur: "#F58220",
        couleurSecondaire: "#FFD199",
        icône: "text",
        imageKey: "chap",
        niveau: "Débutant",
        totalLeçons: 4,
        leçons: [
            {
                id: "1-1",
                titre: "Les voyelles du baoulé",
                durée: "10",
                complétée: true,
                description: "Le baoulé possède 7 voyelles orales. Écoutez chacune et répétez à voix haute.",
                astuce: "Les tons sont essentiels : un même mot peut changer de sens selon son ton haut ou bas !",
                expressions: [
                    { id: "1-1-a", baoulé: "a", phonétique: "a", français: "comme dans « baoulé »", audio: require("../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav") },
                    { id: "1-1-b", baoulé: "e", phonétique: "é", français: "comme dans « été »", audio: require("../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav") },
                    { id: "1-1-c", baoulé: "ɛ", phonétique: "è", français: "comme dans « fête » (ouvert)", audio: require("../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav") },
                    { id: "1-1-d", baoulé: "i", phonétique: "i", français: "comme dans « vie »", audio: require("../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav") },
                    { id: "1-1-e", baoulé: "o", phonétique: "o", français: "comme dans « dos »", audio: require("../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav") },
                    { id: "1-1-f", baoulé: "ɔ", phonétique: "ò", français: "comme dans « fort » (ouvert)", audio: require("../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav") },
                    { id: "1-1-g", baoulé: "u", phonétique: "ou", français: "comme dans « loup »", audio: require("../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav") },
                ],
            },
            {
                id: "1-2",
                titre: "Les consonnes spéciales",
                durée: "12",
                complétée: true,
                description: "Certaines consonnes du baoulé n'existent pas en français. Elles demandent de la pratique.",
                astuce: "Imitez lentement, puis accélérez progressivement. La régularité est la clé !",
                expressions: [
                    { id: "1-2-a", baoulé: "kp", phonétique: "kp", français: "langue au palais + lèvres fermées" },
                    { id: "1-2-b", baoulé: "gb", phonétique: "gb", français: "même position que kp + voix" },
                    { id: "1-2-c", baoulé: "ny", phonétique: "gn", français: "comme « gn » dans « agneau »" },
                    { id: "1-2-d", baoulé: "ŋ", phonétique: "ng", français: "comme « ng » dans « parking »" },
                    { id: "1-2-e", baoulé: "wl", phonétique: "wl", français: "w + l enchaînés rapidement" },
                ],
            },
            {
                id: "1-3",
                titre: "Se présenter en baoulé",
                durée: "15",
                complétée: false,
                description: "Voici les phrases essentielles pour une première présentation. Écoutez et mémorisez.",
                astuce: "Commencez toujours par « Mouin » pour saluer avant de vous présenter !",
                expressions: [
                    { id: "1-3-a", baoulé: "Mouin", phonétique: "mou-in", français: "Bonjour / Bonsoir" },
                    { id: "1-3-b", baoulé: "N'tɔ Aya", phonétique: "n-tò a-ya", français: "Je m'appelle Aya" },
                    { id: "1-3-c", baoulé: "N fi Abidjan", phonétique: "n fi a-bi-jan", français: "Je viens d'Abidjan" },
                    { id: "1-3-d", baoulé: "N wlɛ bla-nyo", phonétique: "n wlɛ bla-nyo", français: "J'ai vingt ans" },
                    { id: "1-3-e", baoulé: "I fɛ ?", phonétique: "i-fɛ", français: "Comment vas-tu ?" },
                    { id: "1-3-f", baoulé: "N kɔ fɛ", phonétique: "n-kò-fɛ", français: "Je vais bien" },
                ],
            },
            {
                id: "1-4",
                titre: "Mini dialogue de présentation",
                durée: "8",
                complétée: false,
                description: "Pratiquez les échanges de présentation entre deux personnes qui se rencontrent.",
                astuce: "Répétez ce dialogue 3 fois à voix haute. Jouez les deux rôles !",
                expressions: [
                    { id: "1-4-a", baoulé: "Mouin ! I fɛ ?", phonétique: "mou-in i-fɛ", français: "Bonjour ! Comment vas-tu ?" },
                    { id: "1-4-b", baoulé: "N kɔ fɛ. Yako !", phonétique: "n-kò-fɛ ya-ko", français: "Je vais bien. Bienvenue !" },
                    { id: "1-4-c", baoulé: "N'tɔ Kouamé. I tɔ ?", phonétique: "n-tò kou-a-mé i-tò", français: "Je m'appelle Kouamé. Et toi ?" },
                    { id: "1-4-d", baoulé: "N'dié !", phonétique: "n-dié", français: "Merci !" },
                    { id: "1-4-e", baoulé: "Anwanwi !", phonétique: "an-wan-wi", français: "Au revoir !" },
                ],
            },
        ],
    },

    // ──────────────────────────────────────────────────────────
    // 2. Vocabulaires Thématiques
    // ──────────────────────────────────────────────────────────
    {
        id: "2",
        titre: "Vocabulaires Thématiques",
        description: "Enrichissez votre vocabulaire avec des mots du quotidien classés par thèmes.",
        couleur: "#00A651",
        couleurSecondaire: "#B8F0D2",
        icône: "library",
        imageKey: "loupe",
        niveau: "Débutant",
        totalLeçons: 4,
        leçons: [
            {
                id: "2-1",
                titre: "La maison et les objets",
                durée: "12",
                complétée: true,
                description: "Apprenez les noms des lieux et objets courants dans une maison baoulé.",
                astuce: "Collez des étiquettes sur vos objets à la maison avec leur nom en baoulé !",
                expressions: [
                    { id: "2-1-a", baoulé: "Fie", phonétique: "fié", français: "Maison" },
                    { id: "2-1-b", baoulé: "Sua", phonétique: "soua", français: "Chambre" },
                    { id: "2-1-c", baoulé: "Dɔ", phonétique: "dò", français: "Porte" },
                    { id: "2-1-d", baoulé: "Din", phonétique: "din", français: "Cuisine" },
                    { id: "2-1-e", baoulé: "Klɔ", phonétique: "klò", français: "Récipient d'eau" },
                    { id: "2-1-f", baoulé: "Akwa", phonétique: "a-kwa", français: "Lit" },
                ],
            },
            {
                id: "2-2",
                titre: "Les animaux",
                durée: "10",
                complétée: false,
                description: "Les animaux jouent un rôle culturel important pour les Baoulés.",
                astuce: "Le bœuf (Do) est un animal très valorisé dans la culture baoulé.",
                expressions: [
                    { id: "2-2-a", baoulé: "Wɔlɔ", phonétique: "wò-lò", français: "Chien" },
                    { id: "2-2-b", baoulé: "Jɔkɔ", phonétique: "jò-kò", français: "Chat" },
                    { id: "2-2-c", baoulé: "Kua", phonétique: "koua", français: "Poule" },
                    { id: "2-2-d", baoulé: "Do", phonétique: "do", français: "Bœuf" },
                    { id: "2-2-e", baoulé: "Nsan", phonétique: "n-san", français: "Serpent" },
                    { id: "2-2-f", baoulé: "Anɔ", phonétique: "a-nò", français: "Oiseau" },
                ],
            },
            {
                id: "2-3",
                titre: "Le marché et les achats",
                durée: "15",
                complétée: false,
                description: "Savoir négocier au marché est une compétence essentielle en pays baoulé !",
                astuce: "La négociation est une pratique culturelle. Ne soyez pas gêné(e) de marchander !",
                expressions: [
                    { id: "2-3-a", baoulé: "Adjamlɛ", phonétique: "ad-jam-lè", français: "Marché" },
                    { id: "2-3-b", baoulé: "Afua", phonétique: "a-foua", français: "Prix" },
                    { id: "2-3-c", baoulé: "Min", phonétique: "min", français: "Acheter" },
                    { id: "2-3-d", baoulé: "Di", phonétique: "di", français: "Vendre" },
                    { id: "2-3-e", baoulé: "Yɛ tɛ", phonétique: "yɛ-tɛ", français: "C'est cher" },
                    { id: "2-3-f", baoulé: "Yɛ dɛ", phonétique: "yɛ-dɛ", français: "C'est bon marché" },
                ],
            },
            {
                id: "2-4",
                titre: "Le corps humain",
                durée: "12",
                complétée: false,
                description: "Apprenez les parties du corps pour mieux communiquer sur la santé.",
                astuce: "Touchez chaque partie du corps en prononçant son nom baoulé pour mémoriser !",
                expressions: [
                    { id: "2-4-a", baoulé: "Ti", phonétique: "ti", français: "Tête" },
                    { id: "2-4-b", baoulé: "Non", phonétique: "non", français: "Œil" },
                    { id: "2-4-c", baoulé: "Tui", phonétique: "toui", français: "Bouche" },
                    { id: "2-4-d", baoulé: "Ba", phonétique: "ba", français: "Main" },
                    { id: "2-4-e", baoulé: "Nan", phonétique: "nan", français: "Pied" },
                    { id: "2-4-f", baoulé: "Wlɔ", phonétique: "wlò", français: "Cœur / Ventre" },
                ],
            },
        ],
    },

    // ──────────────────────────────────────────────────────────
    // 3. Cultures Et Expression Locale
    // ──────────────────────────────────────────────────────────
    {
        id: "3",
        titre: "Cultures Et Expression Locale",
        description: "Plongez dans la richesse culturelle du peuple baoulé : proverbes, traditions et expressions.",
        couleur: "#9B59B6",
        couleurSecondaire: "#DFB8F5",
        icône: "globe",
        imageKey: "idée",
        niveau: "Intermédiaire",
        totalLeçons: 3,
        leçons: [
            {
                id: "3-1",
                titre: "Proverbes baoulés",
                durée: "15",
                complétée: false,
                description: "Les proverbes (Ɛlɛlɛ) transmettent la sagesse de génération en génération. Écoutez-les.",
                astuce: "Les anciens utilisent les proverbes pour enseigner sans juger directement.",
                expressions: [
                    { id: "3-1-a", baoulé: "Suanlɛ wɔ mɔ a, o yɛ kɔ", phonétique: "souan-lè wò mò a o yɛ kò", français: "Quand le chemin est long, on finit par arriver" },
                    { id: "3-1-b", baoulé: "Waka kun a, kun waka", phonétique: "wa-ka koun a koun wa-ka", français: "Aidons-nous mutuellement" },
                    { id: "3-1-c", baoulé: "Anwanwi a yɛ bi", phonétique: "an-wan-wi a yɛ bi", français: "La patience porte ses fruits" },
                    { id: "3-1-d", baoulé: "Fie wlɛ o kpli", phonétique: "fié wlɛ o kpli", français: "La maison est la force de l'homme" },
                ],
            },
            {
                id: "3-2",
                titre: "Les cérémonies et fêtes",
                durée: "18",
                complétée: false,
                description: "Les cérémonies sont au cœur de la vie sociale baoulé. Apprenez leur nom.",
                astuce: "Les funérailles baoulé sont des cérémonies de joie et de célébration de la vie !",
                expressions: [
                    { id: "3-2-a", baoulé: "Awlouwa", phonétique: "aw-lou-wa", français: "Funérailles" },
                    { id: "3-2-b", baoulé: "Gbagba", phonétique: "gba-gba", français: "Fête traditionnelle" },
                    { id: "3-2-c", baoulé: "Ékon", phonétique: "é-kon", français: "Société secrète masculine" },
                    { id: "3-2-d", baoulé: "Sangban", phonétique: "san-gban", français: "Danse rituelle" },
                    { id: "3-2-e", baoulé: "Digbè", phonétique: "dig-bè", français: "Cérémonie de mariage" },
                ],
            },
            {
                id: "3-3",
                titre: "Expressions idiomatiques",
                durée: "12",
                complétée: false,
                description: "Certaines expressions ne se traduisent pas mot à mot. Elles reflètent la culture profonde.",
                astuce: "Ces expressions vous permettront de parler comme un vrai Baoulé !",
                expressions: [
                    { id: "3-3-a", baoulé: "O wlɛ kɔ", phonétique: "o wlɛ kò", français: "Il est courageux (litt. « il va au corps »)" },
                    { id: "3-3-b", baoulé: "N'dɔ ti", phonétique: "n-dò ti", français: "Ma priorité absolue (litt. « ma maison-tête »)" },
                    { id: "3-3-c", baoulé: "Yako fɛ", phonétique: "ya-ko fɛ", français: "Bon courage / Merci pour l'effort" },
                    { id: "3-3-d", baoulé: "Ba kɔ !", phonétique: "ba kò", français: "Allez-y ! Vas-y ! (encouragement)" },
                ],
            },
        ],
    },

    // ──────────────────────────────────────────────────────────
    // 4. Les Nombres
    // ──────────────────────────────────────────────────────────
    {
        id: "4",
        titre: "Les Nombres",
        description: "Maîtrisez les chiffres et les nombres en baoulé pour compter, négocier et indiquer des dates.",
        couleur: "#3498DB",
        couleurSecondaire: "#B3D9F5",
        icône: "calculator",
        imageKey: "main",
        niveau: "Débutant",
        totalLeçons: 3,
        leçons: [
            {
                id: "4-1",
                titre: "Chiffres de 1 à 10",
                durée: "10",
                complétée: false,
                description: "Ces 10 chiffres sont la fondation de tout le système numérique baoulé. Mémorisez-les !",
                astuce: "Comptez vos doigts en baoulé chaque matin pendant une semaine !",
                expressions: [
                    { id: "4-1-a", baoulé: "Kun", phonétique: "koun", français: "1 — Un" },
                    { id: "4-1-b", baoulé: "Nyo", phonétique: "nyo", français: "2 — Deux" },
                    { id: "4-1-c", baoulé: "Sa", phonétique: "sa", français: "3 — Trois" },
                    { id: "4-1-d", baoulé: "Nɲɔ", phonétique: "n-nyo", français: "4 — Quatre" },
                    { id: "4-1-e", baoulé: "Nɲun", phonétique: "n-nyoun", français: "5 — Cinq" },
                    { id: "4-1-f", baoulé: "Nsia", phonétique: "n-sia", français: "6 — Six" },
                    { id: "4-1-g", baoulé: "Nsɔn", phonétique: "n-son", français: "7 — Sept" },
                    { id: "4-1-h", baoulé: "Mɔcɛ", phonétique: "mò-cè", français: "8 — Huit" },
                    { id: "4-1-i", baoulé: "Nɲɔnku", phonétique: "n-nyon-kou", français: "9 — Neuf" },
                    { id: "4-1-j", baoulé: "Bla", phonétique: "bla", français: "10 — Dix" },
                ],
            },
            {
                id: "4-2",
                titre: "Les dizaines et centaines",
                durée: "12",
                complétée: false,
                description: "En baoulé, les dizaines se construisent sur la base de « Bla » (10).",
                astuce: "Le système est multiplicatif : bla-nyo = « deux fois dix » = 20.",
                expressions: [
                    { id: "4-2-a", baoulé: "Bla-nyo", phonétique: "bla-nyo", français: "20 — Vingt" },
                    { id: "4-2-b", baoulé: "Bla-sa", phonétique: "bla-sa", français: "30 — Trente" },
                    { id: "4-2-c", baoulé: "Bla-nɲun", phonétique: "bla-n-nyoun", français: "50 — Cinquante" },
                    { id: "4-2-d", baoulé: "Tankɛ", phonétique: "tan-kɛ", français: "100 — Cent" },
                    { id: "4-2-e", baoulé: "Dɛkɛ", phonétique: "dɛ-kɛ", français: "1000 — Mille" },
                ],
            },
            {
                id: "4-3",
                titre: "Les nombres dans la vie quotidienne",
                durée: "10",
                complétée: false,
                description: "Utilisez les nombres pour parler de votre âge, du prix d'un objet, et du temps.",
                astuce: "Exercez-vous à donner votre âge et votre numéro en baoulé !",
                expressions: [
                    { id: "4-3-a", baoulé: "N wlɛ bla-nyo", phonétique: "n wlɛ bla-nyo", français: "J'ai vingt ans" },
                    { id: "4-3-b", baoulé: "Afua yɛ bla-sa", phonétique: "a-foua yɛ bla-sa", français: "Ça coûte trente (francs)" },
                    { id: "4-3-c", baoulé: "Wawɔ sa", phonétique: "wa-wò sa", français: "Trois enfants" },
                    { id: "4-3-d", baoulé: "Blɛ nyo", phonétique: "blɛ nyo", français: "Deux heures" },
                ],
            },
        ],
    },

    // ──────────────────────────────────────────────────────────
    // 5. Grammaire Simplifiée
    // ──────────────────────────────────────────────────────────
    {
        id: "5",
        titre: "Grammaire Simplifiée",
        description: "Comprenez les structures grammaticales fondamentales pour former vos propres phrases.",
        couleur: "#E74C3C",
        couleurSecondaire: "#FFBCB8",
        icône: "pencil",
        imageKey: "crayon",
        niveau: "Intermédiaire",
        totalLeçons: 4,
        leçons: [
            {
                id: "5-1",
                titre: "Structure de base d'une phrase",
                durée: "15",
                complétée: false,
                description: "En baoulé, l'ordre est Sujet → Verbe → Objet (SVO), comme en français. Écoutez les exemples.",
                astuce: "Les verbes changent peu en baoulé. C'est le contexte qui indique le temps !",
                expressions: [
                    { id: "5-1-a", baoulé: "N kɔ fie", phonétique: "n kò fié", français: "Je vais à la maison" },
                    { id: "5-1-b", baoulé: "O di ñaman", phonétique: "o di nya-man", français: "Il/Elle mange de la viande" },
                    { id: "5-1-c", baoulé: "Bé kɔ adjamlɛ", phonétique: "bé kò ad-jam-lè", français: "Ils vont au marché" },
                    { id: "5-1-d", baoulé: "N tra anwan", phonétique: "n tra an-wan", français: "Je veux de l'eau" },
                ],
            },
            {
                id: "5-2",
                titre: "Les pronoms personnels",
                durée: "10",
                complétée: false,
                description: "Les pronoms baoulé sont courts et simples. Écoutez chacun et répétez.",
                astuce: "Le baoulé n'a pas de genre : « O » signifie à la fois « il » et « elle » !",
                expressions: [
                    { id: "5-2-a", baoulé: "N", phonétique: "n", français: "Je / Moi" },
                    { id: "5-2-b", baoulé: "I", phonétique: "i", français: "Tu / Toi" },
                    { id: "5-2-c", baoulé: "O", phonétique: "o", français: "Il / Elle / Lui" },
                    { id: "5-2-d", baoulé: "Mɛn", phonétique: "mɛn", français: "Nous" },
                    { id: "5-2-e", baoulé: "Ŋun", phonétique: "ngoun", français: "Vous" },
                    { id: "5-2-f", baoulé: "Bé", phonétique: "bé", français: "Ils / Elles" },
                ],
            },
            {
                id: "5-3",
                titre: "Le temps : passé, présent, futur",
                durée: "18",
                complétée: false,
                description: "Le temps est exprimé par des marqueurs simples ajoutés à la phrase.",
                astuce: "Ajoutez « lɛ » pour le passé, « kɔ » pour le futur. La phrase de base est au présent !",
                expressions: [
                    { id: "5-3-a", baoulé: "N di ñaman", phonétique: "n di nya-man", français: "Je mange de la viande (présent)" },
                    { id: "5-3-b", baoulé: "N di ñaman lɛ", phonétique: "n di nya-man lɛ", français: "J'ai mangé de la viande (passé)" },
                    { id: "5-3-c", baoulé: "N di ñaman kɔ", phonétique: "n di nya-man kò", français: "Je vais manger de la viande (futur)" },
                    { id: "5-3-d", baoulé: "N kɔ fie lɛ", phonétique: "n kò fié lɛ", français: "Je suis allé(e) à la maison" },
                ],
            },
            {
                id: "5-4",
                titre: "La négation",
                durée: "10",
                complétée: false,
                description: "Pour nier une phrase, on ajoute « aman » ou « nman » après le verbe.",
                astuce: "La négation est toujours placée APRÈS le verbe principal, jamais avant !",
                expressions: [
                    { id: "5-4-a", baoulé: "N kɔ aman fie", phonétique: "n kò a-man fié", français: "Je ne vais pas à la maison" },
                    { id: "5-4-b", baoulé: "O di nman ñaman", phonétique: "o di n-man nya-man", français: "Il/Elle ne mange pas de viande" },
                    { id: "5-4-c", baoulé: "N tra aman", phonétique: "n tra a-man", français: "Je ne veux pas" },
                    { id: "5-4-d", baoulé: "Bé kɔ aman", phonétique: "bé kò a-man", français: "Ils ne vont pas" },
                ],
            },
        ],
    },

    // ──────────────────────────────────────────────────────────
    // 6. Défis Et Révisions
    //    (pas de leçons avec expressions ici : ce cours a son
    //    propre système de quiz et jeu d'écoute)
    // ──────────────────────────────────────────────────────────
    {
        id: "6",
        titre: "Défis Et Révisions",
        description: "Mettez vos connaissances à l'épreuve avec un quiz et un jeu d'écoute en baoulé !",
        couleur: "#1ABC9C",
        couleurSecondaire: "#B2F0E8",
        icône: "trophy",
        imageKey: "trophy",
        niveau: "Avancé",
        totalLeçons: 2,
        leçons: [], // géré via defisData.ts
    },
];
