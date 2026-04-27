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

// Variable pour stocker la fonction loginWithGoogle au niveau du module
// (pour pouvoir l'utiliser dans ButtonGoogle)

function ConnexionScreen() {
    const [email, setEmail] = useState('');
    const [motDePasse, setMotDePasse] = useState('');
    const [loading, setLoading] = useState(false); // Pour afficher un spinner pendant la connexion
    const router = useRouter();
    const { login } = useAuth(); // On récupère la fonction login du contexte

    const handleConnexion = async () => {
        // Vérifier que les champs ne sont pas vides
        if (!email || !motDePasse) {
            Alert.alert("Erreur", "Veuillez remplir tous les champs");
            return;
        }

        setLoading(true); // Afficher le spinner

        try {
            // Appeler la vraie fonction de connexion Firebase
            await login(email, motDePasse);

            // Si on arrive ici, la connexion a réussi !
            Alert.alert("Succès", "Connexion réussie !", [
                { text: "OK", onPress: () => router.replace('/(tabs)/home') }
            ]);
        } catch (error: any) {
            // Si la connexion échoue, afficher le message d'erreur
            Alert.alert("Erreur de connexion", error.message);
        } finally {
            setLoading(false); // Cacher le spinner
        }
    };

    const handleNavigateToInscription = () => {
        router.push('/register');
    };

    return (
        <View style={styles.formContainer}>
            <Text style={styles.title}>Connexion</Text>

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
                placeholder="Mot de passe"
                secureTextEntry
                value={motDePasse}
                onChangeText={setMotDePasse}
            />

            <TouchableOpacity
                style={[styles.button, loading && styles.buttonDisabled]}
                onPress={handleConnexion}
                disabled={loading} // Désactiver le bouton pendant le chargement
            >
                {loading ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={styles.buttonText}>Se connecter</Text>
                )}
            </TouchableOpacity>

            {/* Lien vers inscription */}
            <View style={styles.inscriptionLinkContainer}>
                <Text style={styles.inscriptionLinkText}>Pas encore inscrit ? </Text>
                <TouchableOpacity onPress={handleNavigateToInscription}>
                    <Text style={styles.inscriptionLink}>S'inscrire</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

function ButtonGoogle() {
    const { loginWithGoogle } = useAuth();
    const [googleLoading, setGoogleLoading] = useState(false);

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

export default function Login() {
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
                        <ConnexionScreen />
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
    // Styles pour le lien d'inscription
    inscriptionLinkContainer: {
        flexDirection: 'row',
        marginTop: 25,
        alignItems: 'center',
    },
    inscriptionLinkText: {
        color: '#fff',
        fontSize: 14,
        opacity: 0.9,
    },
    inscriptionLink: {
        color: '#fff',
        fontSize: 14,
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    }
});
