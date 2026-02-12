import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { Colors } from '../constants/Colors';
import { CartProvider } from '../context/CartContext';

export default function RootLayout() {
  const [loaded] = useFonts({
    // Load fonts here if needed
  });

  if (!loaded) {
    // Basic loading state
    return <View style={{ flex: 1, backgroundColor: Colors.dark }} />;
  }

  return (
    <CartProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="product/[id]" options={{ presentation: 'modal' }} />
      </Stack>
    </CartProvider>
  );
}
