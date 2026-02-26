import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { Colors } from '../constants/Colors';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { ProductsProvider } from '../context/ProductsContext';
import { ProfileProvider } from '../context/ProfileContext';

export default function RootLayout() {
  const [loaded] = useFonts({
    // Load fonts here if needed
  });

  if (!loaded) {
    // Basic loading state
    return <View style={{ flex: 1, backgroundColor: Colors.dark }} />;
  }

  return (
    <AuthProvider>
      <ProfileProvider>
        <ProductsProvider>
          <CartProvider>
            <StatusBar style="dark" />
            <Stack screenOptions={{ headerShown: false }}>
              {/* App Entry */}
              <Stack.Screen name="index" />
              <Stack.Screen name="onboarding" />

              {/* Auth */}
              <Stack.Screen name="auth/login" />
              <Stack.Screen name="auth/signup" />

              <Stack.Screen name="auth/forgot-password" />
              <Stack.Screen name="auth/reset-password" />

              {/* Main Tabs */}
              <Stack.Screen name="(tabs)" />

              {/* Product */}
              <Stack.Screen name="product/[id]" options={{ presentation: 'modal' }} />

              {/* Notifications */}
              <Stack.Screen name="notifications" />

              {/* Checkout Flow */}
              <Stack.Screen name="checkout/coupon" options={{ presentation: 'modal' }} />
              <Stack.Screen name="checkout/payment-method" />
              <Stack.Screen name="checkout/payment-processing" options={{ gestureEnabled: false }} />
              <Stack.Screen name="checkout/payment-success" options={{ gestureEnabled: false }} />
              <Stack.Screen name="checkout/payment-failed" options={{ gestureEnabled: false }} />
              <Stack.Screen name="checkout/order-confirmation" options={{ gestureEnabled: false }} />

              {/* Orders */}
              <Stack.Screen name="orders/tracking" />
              <Stack.Screen name="orders/detail" />

              {/* Profile sub-screens */}
              <Stack.Screen name="profile/edit" />
              <Stack.Screen name="profile/rewards" />
              <Stack.Screen name="profile/settings" />

              {/* Support */}
              <Stack.Screen name="support/store-info" />
              <Stack.Screen name="support/help" />
              <Stack.Screen name="support/contact" />
              <Stack.Screen name="support/about" />
            </Stack>
          </CartProvider>
        </ProductsProvider>
      </ProfileProvider>
    </AuthProvider>
  );
}
