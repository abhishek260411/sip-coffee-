import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
    BackHandler,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

const PaymentFailedScreen = () => {
    const router = useRouter();

    useEffect(() => {
        const onBackPress = () => {
            router.replace('/(tabs)/home' as any);
            return true;
        };

        const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);

        return () => subscription.remove();
    }, [router]);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.content}>
                <View style={styles.failCircle}>
                    <Ionicons name="close" size={60} color="#FFFFFF" />
                </View>

                <Text style={styles.title}>Payment Failed</Text>
                <Text style={styles.subtitle}>
                    Something went wrong. Your money will be refunded if debited.
                </Text>

                <View style={styles.errorCard}>
                    <Ionicons name="information-circle" size={20} color="#FF9500" />
                    <Text style={styles.errorText}>
                        Please check your payment method and try again.
                    </Text>
                </View>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.retryButton}
                    onPress={() => router.push('/checkout/payment-method' as any)}
                    activeOpacity={0.8}
                    accessible={true}
                    accessibilityRole="button"
                    accessibilityLabel="Try again, go to payment method"
                >
                    <Text style={styles.retryButtonText}>Try Again</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.homeButton}
                    onPress={() => router.replace('/(tabs)/home' as any)}
                    activeOpacity={0.7}
                    accessible={true}
                    accessibilityRole="button"
                    accessibilityLabel="Back to home"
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
    failCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#FF3B30',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        shadowColor: '#FF3B30',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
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
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 24,
        paddingHorizontal: 10,
    },
    errorCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 149, 0, 0.1)',
        borderRadius: 12,
        padding: 16,
        gap: 12,
        width: '100%',
    },
    errorText: {
        flex: 1,
        fontSize: 14,
        color: '#FF9500',
        fontWeight: '500',
        lineHeight: 20,
    },
    footer: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        gap: 12,
    },
    retryButton: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    retryButtonText: {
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

export default PaymentFailedScreen;
