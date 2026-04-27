// ============================================================
// DONNÉES POUR LES DÉFIS ET RÉVISIONS (Cours 6)
// ── Quiz : questions à choix multiples
// ── Jeu d'écoute : reconnaître un mot baoulé parmi 4 choix
// ============================================================

// ─── Interface Quiz ─────────────────────────────────────────
export interface QuizQuestion {
    id: string;
    question: string;      // Question posée en français
    baoulé?: string;       // Mot/phrase baoulé à identifier (facultatif)
    phonétique?: string;   // Phonétique associée
    options: string[];     // 4 options de réponse
    bonneRéponse: number;  // Index (0-3) de la bonne réponse
    explication: string;   // Explication affichée après la réponse
    catégorie: string;     // Thème du cours source
}

// ─── Interface Jeu d'écoute ──────────────────────────────────
export interface MotÉcoute {
    id: string;
    baoulé: string;        // Mot/expression à reconnaître (affiché comme "audio")
    phonétique: string;    // Phonétique (aide visuelle)
    options: string[];     // 4 traductions françaises en choix multiple
    bonneRéponse: number;  // Index de la bonne traduction
    catégorie: string;
}

// ─── Questions du Quiz ───────────────────────────────────────
export const QUIZ_QUESTIONS: QuizQuestion[] = [
    {
        id: "q1",
        question: "Que signifie « Mouin » en baoulé ?",
        baoulé: "Mouin",
        phonétique: "mou-in",
        options: ["Au revoir", "Bonjour / Bonsoir", "Merci", "Comment vas-tu ?"],
        bonneRéponse: 1,
        explication: "« Mouin » est la salutation universelle en baoulé, utilisée aussi bien le matin que le soir.",
        catégorie: "Salutations",
    },
    {
        id: "q2",
        question: "Comment dit-on « Maison » en baoulé ?",
        options: ["Sua", "Dɔ", "Fie", "Din"],
        bonneRéponse: 2,
        explication: "« Fie » signifie maison. « Sua » = chambre, « Dɔ » = porte, « Din » = cuisine.",
        catégorie: "Vocabulaire",
    },
    {
        id: "q3",
        question: "Quel pronom baoulé correspond à « Je / Moi » ?",
        options: ["O", "Bé", "I", "N"],
        bonneRéponse: 3,
        explication: "« N » signifie je/moi. « I » = tu/toi, « O » = il/elle, « Bé » = ils/elles.",
        catégorie: "Grammaire",
    },
    {
        id: "q4",
        question: "Comment traduit-on la phrase « N kɔ aman fie » ?",
        baoulé: "N kɔ aman fie",
        phonétique: "n kò a-man fié",
        options: ["Je vais à la maison", "Je ne vais pas à la maison", "Il va à la maison", "Nous allons à la maison"],
        bonneRéponse: 1,
        explication: "« aman » est le marqueur de négation en baoulé, placé après le verbe. N = je, kɔ = aller, fie = maison.",
        catégorie: "Grammaire",
    },
    {
        id: "q5",
        question: "Que signifie le chiffre « Bla » en baoulé ?",
        baoulé: "Bla",
        phonétique: "bla",
        options: ["5", "8", "10", "20"],
        bonneRéponse: 2,
        explication: "« Bla » = 10. Les dizaines sont formées sur cette base : Bla-nyo = 20 (2 × 10).",
        catégorie: "Chiffres",
    },
    {
        id: "q6",
        question: "Comment dit-on « Je vais bien » en baoulé ?",
        options: ["N kplin", "N kɔ fɛ", "N wlɔ", "N tra"],
        bonneRéponse: 1,
        explication: "« N kɔ fɛ » = Je vais bien. C'est la réponse standard à « I fɛ ? » (Comment vas-tu ?).",
        catégorie: "Salutations",
    },
    {
        id: "q7",
        question: "Quel marqueur ajoute-t-on à une phrase pour exprimer le passé ?",
        options: ["kɔ", "aman", "lɛ", "bé"],
        bonneRéponse: 2,
        explication: "On ajoute « lɛ » à la fin de la phrase pour le passé. Ex : N di ñaman lɛ = J'ai mangé de la viande.",
        catégorie: "Grammaire",
    },
    {
        id: "q8",
        question: "Que signifie « Wɔlɔ » en baoulé ?",
        baoulé: "Wɔlɔ",
        phonétique: "wò-lò",
        options: ["Chat", "Serpent", "Poule", "Chien"],
        bonneRéponse: 3,
        explication: "« Wɔlɔ » = Chien. « Jɔkɔ » = Chat, « Nsan » = Serpent, « Kua » = Poule.",
        catégorie: "Vocabulaire",
    },
    {
        id: "q9",
        question: "Comment dit-on « Marché » en baoulé ?",
        options: ["Afua", "Adjamlɛ", "Klɔ", "Sua"],
        bonneRéponse: 1,
        explication: "« Adjamlɛ » = Marché. « Afua » = Prix, « Klɔ » = récipient d'eau, « Sua » = chambre.",
        catégorie: "Vocabulaire",
    },
    {
        id: "q10",
        question: "Que signifie le proverbe « Waka kun a, kun waka » ?",
        baoulé: "Waka kun a, kun waka",
        options: [
            "La maison est la force de l'homme",
            "Aidons-nous mutuellement",
            "Quand le chemin est long, on finit par arriver",
            "La patience porte ses fruits",
        ],
        bonneRéponse: 1,
        explication: "Ce proverbe illustre la valeur de l'entraide dans la culture baoulé.",
        catégorie: "Culture",
    },
    {
        id: "q11",
        question: "Comment dit-on « Merci » en baoulé ?",
        baoulé: "?",
        options: ["Yako", "N'dié", "Mouin", "Anwanwi"],
        bonneRéponse: 1,
        explication: "« N'dié » = Merci. « Yako » = Bienvenue/Courage, « Anwanwi » = Au revoir.",
        catégorie: "Salutations",
    },
    {
        id: "q12",
        question: "Quel mot baoulé signifie « Tête » ?",
        options: ["Ba", "Non", "Nan", "Ti"],
        bonneRéponse: 3,
        explication: "« Ti » = Tête. « Ba » = Main, « Non » = Œil, « Nan » = Pied.",
        catégorie: "Vocabulaire",
    },
];

// ─── Mots pour le Jeu d'écoute ───────────────────────────────
export const MOTS_ÉCOUTE: MotÉcoute[] = [
    {
        id: "e1",
        baoulé: "Mouin",
        phonétique: "mou-in",
        options: ["Au revoir", "Bonjour", "Merci", "Comment vas-tu ?"],
        bonneRéponse: 1,
        catégorie: "Salutations",
    },
    {
        id: "e2",
        baoulé: "Fie",
        phonétique: "fié",
        options: ["Chambre", "Porte", "Maison", "Cuisine"],
        bonneRéponse: 2,
        catégorie: "Vocabulaire",
    },
    {
        id: "e3",
        baoulé: "N'dié",
        phonétique: "n-dié",
        options: ["Bonjour", "Au revoir", "Bienvenue", "Merci"],
        bonneRéponse: 3,
        catégorie: "Salutations",
    },
    {
        id: "e4",
        baoulé: "Wɔlɔ",
        phonétique: "wò-lò",
        options: ["Chat", "Chien", "Poule", "Bœuf"],
        bonneRéponse: 1,
        catégorie: "Animaux",
    },
    {
        id: "e5",
        baoulé: "Bla",
        phonétique: "bla",
        options: ["5", "8", "2", "10"],
        bonneRéponse: 3,
        catégorie: "Chiffres",
    },
    {
        id: "e6",
        baoulé: "Adjamlɛ",
        phonétique: "ad-jam-lè",
        options: ["Prix", "Maison", "Marché", "Cuisine"],
        bonneRéponse: 2,
        catégorie: "Vocabulaire",
    },
    {
        id: "e7",
        baoulé: "Ti",
        phonétique: "ti",
        options: ["Main", "Pied", "Œil", "Tête"],
        bonneRéponse: 3,
        catégorie: "Corps",
    },
    {
        id: "e8",
        baoulé: "Anwanwi",
        phonétique: "an-wan-wi",
        options: ["Au revoir", "Bonjour", "Merci", "Courage"],
        bonneRéponse: 0,
        catégorie: "Salutations",
    },
    {
        id: "e9",
        baoulé: "Nyo",
        phonétique: "nyo",
        options: ["1", "3", "2", "4"],
        bonneRéponse: 2,
        catégorie: "Chiffres",
    },
    {
        id: "e10",
        baoulé: "Yɛ tɛ",
        phonétique: "yɛ-tɛ",
        options: ["C'est bon marché", "C'est cher", "Je veux acheter", "C'est gratuit"],
        bonneRéponse: 1,
        catégorie: "Marché",
    },
    {
        id: "e11",
        baoulé: "O",
        phonétique: "o",
        options: ["Je", "Tu", "Nous", "Il / Elle"],
        bonneRéponse: 3,
        catégorie: "Grammaire",
    },
    {
        id: "e12",
        baoulé: "Kua",
        phonétique: "koua",
        options: ["Chat", "Chien", "Poule", "Serpent"],
        bonneRéponse: 2,
        catégorie: "Animaux",
    },
];
