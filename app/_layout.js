import { Stack } from "expo-router";
import { Provider as PaperProvider } from "react-native-paper";
import { useFonts } from "expo-font";

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        "Inter-Regular": require("../assets/fonts/Inter-Regular.ttf"),
        "Inter-Medium": require("../assets/fonts/Inter-Medium.ttf"),
        "Inter-Bold": require("../assets/fonts/Inter-Bold.ttf"),
    });

    if (!fontsLoaded) return null;

    return (
        <PaperProvider>
            <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
                <Stack.Screen name="splash" options={{ gestureEnabled: false }} />
                <Stack.Screen name="(auth)" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="(addition)" />
            </Stack>
        </PaperProvider>
    );
}
