import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../contexts/AuthContext';
import { ProgressProvider } from '../contexts/ProgressContext';

export default function RootLayout() {
    return (
        // AuthProvider enveloppe TOUT l'app
        // Comme ça, toutes les pages peuvent accéder à useAuth()
        <SafeAreaProvider>
            <AuthProvider>
                <ProgressProvider>
                    <Stack screenOptions={{ headerShown: false }}>
                        <Stack.Screen name="index" />
                        <Stack.Screen name="register" />
                        <Stack.Screen name="login" />
                        <Stack.Screen name="bienvenue" />
                        <Stack.Screen name="(tabs)" />
                        <Stack.Screen name="cours/[id]" options={{ headerShown: false }} />
                    </Stack>
                </ProgressProvider>
            </AuthProvider>
        </SafeAreaProvider>
    );
}
