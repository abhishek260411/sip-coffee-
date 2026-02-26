import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { doc, onSnapshot, Timestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from '../../configs/firebaseConfig';

const TrackingScreen = () => {
    const router = useRouter();
    const { id } = useLocalSearchParams();
    const [order, setOrder] = useState<any>(null);

    useEffect(() => {
        if (!id) return;

        const normalizedId = Array.isArray(id) ? id[0] : id;
        const orderRef = doc(db, 'orders', normalizedId);

        const unsubscribe = onSnapshot(orderRef, (docSnap) => {
            if (docSnap.exists()) {
                setOrder({ id: docSnap.id, ...docSnap.data() });
            }
        });

        return () => unsubscribe();
    }, [id]);

    if (!order) {
        return (
            <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#D17842" />
            </SafeAreaView>
        );
    }

    // Determine steps based on order status: PLACED -> PREPARING -> READY -> COMPLETED
    const statuses = ['PLACED', 'PREPARING', 'READY', 'COMPLETED'];
    let currentStepIndex = statuses.indexOf(order.status);
    if (currentStepIndex === -1) currentStepIndex = 0; // fallback

    const steps = [
        { label: 'Order Placed', time: order.createdAt ? (order.createdAt as Timestamp).toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '', done: currentStepIndex >= 0 },
        { label: 'Preparing', time: currentStepIndex >= 1 ? 'Working on it' : '', done: currentStepIndex >= 1 },
        { label: 'Ready for Pickup', time: currentStepIndex >= 2 ? 'At counter' : '', done: currentStepIndex >= 2 },
        { label: 'Picked Up', time: currentStepIndex >= 3 ? 'Completed' : '', done: currentStepIndex >= 3 },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => router.back()}
                    style={styles.backButton}
                    accessible={true}
                    accessibilityRole="button"
                    accessibilityLabel="Back"
                >
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Track Order</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.orderIdCard}>
                    <View>
                        <Text style={styles.orderIdLabel}>Order ID</Text>
                        <Text style={styles.orderIdValue}>#{order.id.substring(0, 8).toUpperCase()}</Text>
                    </View>
                    <View style={styles.etaBadge}>
                        <Ionicons name="time-outline" size={16} color="#D17842" />
                        <Text style={styles.etaText}>
                            {order.status === 'COMPLETED' ? 'Done' : '~15 min'}
                        </Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>Order Status</Text>

                <View style={styles.stepsContainer}>
                    {steps.map((step, index) => (
                        <View key={index} style={styles.stepRow}>
                            <View style={styles.stepTimeline}>
                                <View style={[styles.stepCircle, step.done && styles.stepCircleDone]}>
                                    {step.done && <Ionicons name="checkmark" size={12} color="#FFFFFF" />}
                                </View>
                                {index < steps.length - 1 && (
                                    <View style={[styles.stepLineV, step.done && styles.stepLineVDone]} />
                                )}
                            </View>
                            <View style={styles.stepContent}>
                                <Text style={[styles.stepLabel, step.done && styles.stepLabelDone]}>{step.label}</Text>
                                {step.time ? <Text style={styles.stepTime}>{step.time}</Text> : null}
                            </View>
                        </View>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>Order Summary</Text>
                <View style={styles.summaryCard}>
                    {(order.items || []).map((item: any, idx: number) => (
                        <View key={idx} style={styles.summaryRow} accessible={true} accessibilityLabel={`${item.name} x${item.quantity}, ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.price)}`}>
                            <Text style={styles.summaryItem}>{item.name} {item.size ? `(${item.size})` : ''} x{item.quantity}</Text>
                            <Text style={styles.summaryPrice}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.price)}</Text>
                        </View>
                    ))}
                    <View style={styles.summaryDivider} />
                    <View style={styles.summaryRow} accessible={true} accessibilityLabel={`Total price, ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(order.finalAmount || 0)}`}>
                        <Text style={styles.summaryTotal}>Total</Text>
                        <Text style={styles.summaryTotalPrice}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(order.finalAmount || 0)}</Text>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 12,
    },
    backButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    orderIdCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
    },
    orderIdLabel: {
        fontSize: 13,
        color: '#8E8E93',
        marginBottom: 4,
    },
    orderIdValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    etaBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(209, 120, 66, 0.1)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 10,
        gap: 6,
    },
    etaText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#D17842',
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 16,
    },
    stepsContainer: {
        marginBottom: 32,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
    },
    stepTimeline: {
        alignItems: 'center',
        width: 30,
    },
    stepCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#E5E5EA',
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepCircleDone: {
        backgroundColor: '#34C759',
    },
    stepLineV: {
        width: 2,
        height: 32,
        backgroundColor: '#E5E5EA',
    },
    stepLineVDone: {
        backgroundColor: '#34C759',
    },
    stepContent: {
        flex: 1,
        marginLeft: 14,
        paddingBottom: 24,
    },
    stepLabel: {
        fontSize: 16,
        fontWeight: '500',
        color: '#C7C7CC',
    },
    stepLabelDone: {
        color: '#1C1C1E',
        fontWeight: '600',
    },
    stepTime: {
        fontSize: 13,
        color: '#8E8E93',
        marginTop: 2,
    },
    summaryCard: {
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        padding: 20,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 4,
    },
    summaryItem: {
        fontSize: 15,
        color: '#3A3A3C',
    },
    summaryPrice: {
        fontSize: 15,
        color: '#3A3A3C',
        fontWeight: '500',
    },
    summaryDivider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#C6C6C8',
        marginVertical: 12,
    },
    summaryTotal: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    summaryTotalPrice: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1C1C1E',
    },
});

export default TrackingScreen;
