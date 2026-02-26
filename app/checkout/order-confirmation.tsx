import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
    BackHandler,
    Platform,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const OrderConfirmationScreen = () => {
    const router = useRouter();

    useEffect(() => {
        if (Platform.OS === 'android') {
            const onBackPress = () => {
                router.replace('/(tabs)/home' as any);
                return true;
            };

            const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);

            return () => subscription.remove();
        }
    }, [router]);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.content}>
                <View style={styles.iconCircle}>
                    <Ionicons name="cafe" size={48} color="#D17842" />
                </View>

                <Text style={styles.title}>Order Confirmed</Text>
                <Text style={styles.subtitle}>
                    Your coffee is being prepared with love ☕
                </Text>

                <View style={styles.card}>
                    <View style={styles.cardRow}>
                        <Text style={styles.cardLabel}>Order No.</Text>
                        <Text style={styles.cardValue}>#SIP-28491</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.cardRow}>
                        <Text style={styles.cardLabel}>Estimated Time</Text>
                        <Text style={styles.cardValue}>12–15 min</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.cardRow}>
                        <Text style={styles.cardLabel}>Pickup At</Text>
                        <Text style={styles.cardValue}>Store #1, Main St</Text>
                    </View>
                </View>

                <View style={styles.tipCard}>
                    <Ionicons name="bulb-outline" size={18} color="#FF9500" />
                    <Text style={styles.tipText}>
                        You'll get a notification when your order is ready for pickup.
                    </Text>
                </View>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.trackButton}
                    onPress={() => router.push('/orders/tracking' as any)}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel="Track My Order"
                >
                    <Ionicons name="location" size={18} color="#FFFFFF" />
                    <Text style={styles.trackButtonText}>Track My Order</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.homeButton}
                    onPress={() => router.replace('/(tabs)/home' as any)}
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    accessibilityLabel="Back to Home"
                >
                    <Text style={styles.homeButtonText}>Back to Home</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
    },
    iconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(209, 120, 66, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#8E8E93',
        marginBottom: 32,
    },
    card: {
        width: '100%',
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
    },
    cardRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 4,
    },
    cardLabel: {
        fontSize: 15,
        color: '#8E8E93',
    },
    cardValue: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#C6C6C8',
        marginVertical: 12,
    },
    tipCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 149, 0, 0.08)',
        borderRadius: 12,
        padding: 14,
        gap: 10,
        width: '100%',
    },
    tipText: {
        flex: 1,
        fontSize: 13,
        color: '#FF9500',
        lineHeight: 18,
        fontWeight: '500',
    },
    footer: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        gap: 12,
    },
    trackButton: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        height: 56,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    trackButtonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
    homeButton: {
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    homeButtonText: {
        color: '#1C1C1E',
        fontSize: 17,
        fontWeight: '600',
    },
});

export default OrderConfirmationScreen;
