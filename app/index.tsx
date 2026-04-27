import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../contexts/AuthContext';

export default function Index() {
    const { user, isLoading } = useAuth();

    // Pendant qu'on vérifie si l'utilisateur est connecté,
    // on affiche un écran de chargement
    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F57C00' }}>
                <ActivityIndicator size="large" color="#fff" />
            </View>
        );
    }

    // Si l'utilisateur est connecté → aller à la page Home
    if (user) {
        return <Redirect href="/(tabs)/home" />;
    }

    // Si l'utilisateur n'est PAS connecté → aller à l'inscription
    return <Redirect href="/login" />;
}
