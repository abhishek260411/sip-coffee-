import { useLocalSearchParams, useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp, Timestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    StatusBar,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { auth, db } from '../../configs/firebaseConfig';
import { useCart } from '../../context/CartContext';
import { useProfile } from '../../context/ProfileContext';

const PaymentProcessingScreen = () => {
    const router = useRouter();
    const { method } = useLocalSearchParams();
    const [status, setStatus] = useState<'processing' | 'success' | 'failed'>('processing');
    const { cart, cartTotal, clearCart } = useCart();
    const { profile } = useProfile();
    const [orderId, setOrderId] = useState<string>('');
    const [orderAmount, setOrderAmount] = useState<number>(0);

    useEffect(() => {
        const processOrder = async () => {
            try {
                if (!cart || cart.length === 0) {
                    throw new Error('Cart is empty');
                }

                // Wait a tiny bit just to show the UI
                await new Promise(resolve => setTimeout(resolve, 1500));

                const user = auth.currentUser; // may be null for guest
                const now = new Date();
                const pickupTime = new Date(now.getTime() + 15 * 60000); // 15 mins later

                const orderData = {
                    userId: user?.uid || 'guest',
                    customerName: profile?.name || user?.displayName || 'Guest',
                    customerPhone: profile?.phone || '',
                    customerEmail: user?.email || '',
                    items: cart.map(item => ({
                        productId: item.id,
                        name: item.name,
                        quantity: item.quantity,
                        price: item.price,
                        size: item.size,
                        sugar: item.sugar,
                        ice: item.ice
                    })),
                    totalAmount: cartTotal,
                    taxAmount: 0,
                    discountAmount: 0,
                    finalAmount: cartTotal,
                    status: 'PLACED',
                    pickupTime: Timestamp.fromDate(pickupTime),
                    paymentStatus: method === 'cod' ? 'PENDING' : 'PAID',
                    paymentMethod: method || 'unknown',
                    createdAt: serverTimestamp(),
                };

                // Add to Firestore
                const docRef = await addDoc(collection(db, 'orders'), orderData);

                // Save for success screen
                setOrderId(docRef.id);
                setOrderAmount(cartTotal);

                // Success
                setStatus('success');
                clearCart();
            } catch (error) {
                console.error("Order processing failed:", error);
                setStatus('failed');
            }
        };

        processOrder();
    }, []);

    useEffect(() => {
        if (status === 'success') {
            const timer = setTimeout(() => {
                router.replace({
                    pathname: '/checkout/payment-success',
                    params: {
                        orderId: orderId,
                        amount: orderAmount.toFixed(2),
                        pickupTime: '~15 mins',
                    },
                } as any);
            }, 800);
            return () => clearTimeout(timer);
        } else if (status === 'failed') {
            const timer = setTimeout(() => {
                router.replace('/checkout/payment-failed' as any);
            }, 800);
            return () => clearTimeout(timer);
        }
    }, [status]);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.content}>
                <ActivityIndicator size="large" color="#D17842" style={styles.spinner} />
                <Text style={styles.title}>Processing Payment</Text>
                <Text style={styles.subtitle}>Please don't close the app…</Text>

                <View style={styles.stepsContainer}>
                    <View style={styles.stepRow} accessibilityLabel="Verifying details: Completed">
                        <View style={[styles.stepDot, styles.stepDotDone]} />
                        <Text style={[styles.stepText, styles.stepTextDone]}>Verifying details</Text>
                    </View>
                    <View style={styles.stepLine} />
                    <View style={styles.stepRow} accessibilityLabel={`Processing payment: ${status === 'processing' ? 'In progress' : status}`}>
                        <View style={[
                            styles.stepDot,
                            (status === 'success' || status === 'failed') && styles.stepDotDone,
                            status === 'failed' && styles.stepDotFailed
                        ]} />
                        <Text style={[
                            styles.stepText,
                            (status === 'success' || status === 'failed') && styles.stepTextDone,
                            status === 'failed' && styles.stepTextFailed
                        ]}>
                            Processing payment
                        </Text>
                    </View>
                    <View style={styles.stepLine} />
                    <View style={styles.stepRow} accessibilityLabel={`${status === 'failed' ? 'Payment failed' : 'Confirming order'}: ${status === 'processing' ? 'Pending' : status}`}>
                        <View style={[
                            styles.stepDot,
                            status === 'success' && styles.stepDotDone,
                            status === 'failed' && styles.stepDotFailed
                        ]} />
                        <Text style={[
                            styles.stepText,
                            status === 'success' && styles.stepTextDone,
                            status === 'failed' && styles.stepTextFailed
                        ]}>
                            {status === 'failed' ? 'Payment failed' : 'Confirming order'}
                        </Text>
                    </View>
                </View>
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
        paddingHorizontal: 40,
    },
    spinner: {
        marginBottom: 24,
        transform: [{ scale: 1.3 }],
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        color: '#8E8E93',
        marginBottom: 48,
    },
    stepsContainer: {
        alignSelf: 'flex-start',
        width: '100%',
        paddingHorizontal: 20,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    stepDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#E5E5EA',
    },
    stepDotDone: {
        backgroundColor: '#34C759',
    },
    stepDotFailed: {
        backgroundColor: '#FF3B30',
    },
    stepText: {
        fontSize: 15,
        color: '#C7C7CC',
        fontWeight: '500',
    },
    stepTextDone: {
        color: '#1C1C1E',
    },
    stepTextFailed: {
        color: '#FF3B30',
    },
    stepLine: {
        width: 2,
        height: 24,
        backgroundColor: '#E5E5EA',
        marginLeft: 4,
    },
});

export default PaymentProcessingScreen;
