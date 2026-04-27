// FICHIER AUTO-GENERÉ : NE PAS MODIFIER MANUELLEMENT !
// Exécutez "node scripts/generateAudioMap.js" pour mettre à jour cette liste
// chaque fois que vous ajoutez ou renommez un fichier audio dans ../assets/audio.

export const AUDIO_MAP: Record<string, any> = {
  'FAUT_DONNER_PAPIER_LA_AUX_GENS': require('../assets/audio/FAUT_DONNER_PAPIER_LA_AUX_GENS.wav'),
  'FAUT_PAS_REVEILLER_LES_GENS': require('../assets/audio/FAUT_PAS_REVEILLER_LES_GENS.wav'),
};

// --- Fonction d'aide ---
// Récupère l'audio en cherchant le nom exact ou le nom où
// les caractères interdits pour Windows/fichiers on été remplacés par _.
export function getAudioByTranslation(translation: string) {
    if (AUDIO_MAP[translation]) {
        return AUDIO_MAP[translation];
    }
    // Au cas où le nom du fichier remplace les "/" ou "?" par "_"
    const safeTranslation = translation.replace(/[\\/:\*\?"<>\|]/g, '_');
    if (AUDIO_MAP[safeTranslation]) {
        return AUDIO_MAP[safeTranslation];
    }
    return null;
}
