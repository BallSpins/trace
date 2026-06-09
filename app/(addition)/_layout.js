import { Stack } from 'expo-router'

export default function AdditionLayout() {
  return (
    <Stack screenOptions={{
        headerShown: true, // tampilkan header
        headerTitle: ''
        // headerTitleAlign: "center", // opsional biar rapi
      }}>
        <Stack.Screen name='report-assigned' options={{ animation: "slide_from_bottom" }} />
        <Stack.Screen name='report-create' options={{ animation: "slide_from_bottom" }} />
        <Stack.Screen name='report-view' options={{ animation: "slide_from_bottom" }} />
        <Stack.Screen name='profile' options={{ animation: "slide_from_bottom" }} />
    </Stack>
  )
}
