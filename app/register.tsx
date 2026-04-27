import {
    ActivityIndicator,
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

function InscriptionScreen() {
    const [nom, setNom] = useState('');
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [confirmMotDePasse, setConfirmMotDePasse] = useState('');
    const [loading, setLoading] = useState(false); // Pour afficher un spinner
    const router = useRouter();
    const { register } = useAuth(); // On récupère la fonction register du contexte

    const handleInscription = async () => {
        // Vérifier que les champs ne sont pas vides
        if (!nom || !email || !motDePasse || !confirmMotDePasse) {
            Alert.alert("Erreur", "Veuillez remplir tous les champs");
            return;
        }

        // Vérifier que les mots de passe correspondent
        if (motDePasse !== confirmMotDePasse) {
            Alert.alert("Erreur", "Les mots de passe ne correspondent pas");
            return;
        }

        // Vérifier la longueur du mot de passe (Firebase exige au moins 6 caractères)
        if (motDePasse.length < 6) {
            Alert.alert("Erreur", "Le mot de passe doit contenir au moins 6 caractères");
            return;
        }

        setLoading(true); // Afficher le spinner

        try {
            // Appeler la vraie fonction d'inscription Firebase
            await register(nom, email, motDePasse);

            // Si on arrive ici, l'inscription a réussi !
            Alert.alert("Succès", "Inscription réussie ! Bienvenue 🎉", [
                { text: "OK", onPress: () => router.replace('/bienvenue') }
            ]);
        } catch (error: any) {
            // Si l'inscription échoue, afficher le message d'erreur traduit
            Alert.alert("Erreur d'inscription", error.message);
        } finally {
            setLoading(false); // Cacher le spinner
        }
    };

    return (
        <View style={styles.formContainer}>
            <Text style={styles.title}>Créer un compte</Text>

            <Text style={styles.label}>Nom</Text>
            <TextInput
                style={styles.input}
                placeholder="Nom complet"
                value={nom}
                onChangeText={setNom}
            />

            <Text style={styles.label}>Email</Text>
            <TextInput
                style={styles.input}
                placeholder="Email"
                keyboardType="email-address"
                autoCapitalize="none"
                value={email}
                onChangeText={setEmail}
            />

            <Text style={styles.label}>Mot de passe</Text>
            <TextInput
                style={styles.input}
                placeholder="Mot de passe (min. 6 caractères)"
                secureTextEntry
                value={motDePasse}
                onChangeText={setMotDePasse}
            />

            <Text style={styles.label}>Confirmer mot de passe</Text>
            <TextInput
                style={styles.input}
                placeholder="Confirmer mot de passe"
                secureTextEntry
                value={confirmMotDePasse}
                onChangeText={setConfirmMotDePasse}
            />

            <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleInscription}
                disabled={loading} // Désactiver pendant le chargement
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>S'inscrire</Text>
                )}
            </TouchableOpacity>

            {/* Lien vers connexion */}
            <View style={styles.loginLinkContainer}>
                <Text style={styles.loginLinkText}>Déjà inscrit ? </Text>
                <TouchableOpacity onPress={() => router.push('/login')}>
                    <Text style={styles.loginLink}>Connectez-vous</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

function ButtonGoogle() {
    const { loginWithGoogle } = useAuth();
    const [googleLoading, setGoogleLoading] = useState(false);
    const router = useRouter();

    const handleGoogleLogin = async () => {
        setGoogleLoading(true);
        try {
            await loginWithGoogle();
            // La navigation se fait automatiquement via onAuthStateChanged
        } catch (error: any) {
            Alert.alert("Erreur", error.message);
        } finally {
            setGoogleLoading(false);
        }
    };

    return (
        <TouchableOpacity
            style={[styles.googleButton, googleLoading && styles.buttonDisabled]}
            onPress={handleGoogleLogin}
            disabled={googleLoading}
        >
            {googleLoading ? (
                <ActivityIndicator color="#fff" />
            ) : (
                <>
                    <AntDesign name="google" size={20} color="#fff" />
                    <Text style={styles.googleButtonText}>Se connecter avec Google</Text>
                </>
            )}
        </TouchableOpacity>
    );
}

export default function Register() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: '#F77F00' }}>
            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.container}>
                        <Image
                            source={require('../assets/images/logo.png')}
                            style={styles.logo}
                        />
                        <InscriptionScreen />
                        <Text style={styles.ou}>— OU —</Text>
                        <ButtonGoogle />
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
    },
    container: {
        flex: 1,
        backgroundColor: '#F77F00',
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingVertical: 30,
        paddingHorizontal: 20,
    },
    logo: {
        width: 120,
        height: 120,
        marginBottom: 20,
    },
    formContainer: {
        width: '100%',
        alignItems: 'center',
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 25,
        color: '#fff',
    },
    input: {
        width: '100%',
        height: 45,
        backgroundColor: '#ffffff',
        borderRadius: 8,
        paddingHorizontal: 12,
        marginBottom: 12,
        color: '#333',
        fontSize: 15,
    },
    button: {
        backgroundColor: '#009E60',
        width: '100%',
        height: 45,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 10,
    },
    buttonDisabled: {
        opacity: 0.7,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 15,
    },
    googleButton: {
        backgroundColor: '#4285F4',
        width: '100%',
        height: 45,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    googleButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 15,
    },
    label: {
        alignSelf: 'flex-start',
        marginBottom: 5,
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
    },
    ou: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '600',
        marginVertical: 20,
        opacity: 0.9,
    },
    // Styles pour le lien de connexion
    loginLinkContainer: {
        flexDirection: 'row',
        marginTop: 25,
        alignItems: 'center',
    },
    loginLinkText: {
        color: '#fff',
        fontSize: 14,
        opacity: 0.9,
    },
    loginLink: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    }
});
