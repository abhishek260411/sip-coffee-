import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { doc, onSnapshot, Timestamp } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from '../../configs/firebaseConfig';

const OrderDetailScreen = () => {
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

    const handleReorder = () => {
        // TODO: Implement reorder logic
        Alert.alert('Reorder', 'Reorder feature coming soon!');
    };

    const handleHelp = () => {
        router.push('/support/help' as any);
    };

    if (!order) {
        return (
            <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#D17842" />
            </SafeAreaView>
        );
    }

    let statusColor = '#FF9500';
    let statusIcon = 'time-outline';
    if (order.status === 'COMPLETED' || order.status === 'DELIVERED') {
        statusColor = '#34C759';
        statusIcon = 'checkmark-circle';
    } else if (order.status === 'CANCELLED') {
        statusColor = '#FF3B30';
        statusIcon = 'close-circle';
    }

    const orderDate = order.createdAt ? (order.createdAt as Timestamp).toDate() : new Date();

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Order Detail</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Order status */}
                <View style={styles.statusCard}>
                    <View style={[styles.statusIcon, { backgroundColor: `${statusColor}1A` }]}>
                        <Ionicons name={statusIcon as any} size={24} color={statusColor} />
                    </View>
                    <View>
                        <Text style={[styles.statusTitle, { color: statusColor }]}>{order.status}</Text>
                        <Text style={styles.statusDate}>
                            {orderDate.toLocaleDateString()} {orderDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </Text>
                    </View>
                </View>

                {/* Order ID */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Order Info</Text>
                    <View style={styles.infoCard}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Order ID</Text>
                            <Text style={styles.infoValue}>#{order.id.substring(0, 8).toUpperCase()}</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Date</Text>
                            <Text style={styles.infoValue}>
                                {orderDate.toLocaleDateString()} {orderDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Payment</Text>
                            <Text style={styles.infoValue}>{order.paymentMethod ? order.paymentMethod.toUpperCase() : 'UPI'}</Text>
                        </View>
                    </View>
                </View>

                {/* Items */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Items</Text>
                    <View style={styles.infoCard}>
                        {(order.items || []).map((item: any, idx: number) => (
                            <View style={styles.itemRow} key={idx} accessible={true} accessibilityLabel={`${item.quantity} ${item.name}, ${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.price * item.quantity)}`}>
                                <View style={styles.itemLeft}>
                                    <Text style={styles.itemQty}>x{item.quantity}</Text>
                                    <Text style={styles.itemName}>{item.name} {item.size ? `(${item.size})` : ''}</Text>
                                </View>
                                <Text style={styles.itemPrice}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(item.price * item.quantity)}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Bill */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Bill Details</Text>
                    <View style={styles.infoCard}>
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Item Total</Text>
                            <Text style={styles.infoValue}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(order.totalAmount || 0)}</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoRow}>
                            <Text style={styles.infoLabel}>Discount</Text>
                            <Text style={[styles.infoValue, { color: '#34C759' }]}>-{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(order.discountAmount || 0)}</Text>
                        </View>
                        <View style={styles.infoDivider} />
                        <View style={styles.infoRow}>
                            <Text style={styles.totalLabel}>Total</Text>
                            <Text style={styles.totalValue}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(order.finalAmount || 0)}</Text>
                        </View>
                    </View>
                </View>

                {/* Actions */}
                <View style={styles.actionsRow}>
                    <TouchableOpacity style={styles.actionButton} activeOpacity={0.7} onPress={handleReorder}>
                        <Ionicons name="refresh" size={18} color="#D17842" />
                        <Text style={styles.actionText}>Reorder</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.actionButton} activeOpacity={0.7} onPress={handleHelp}>
                        <Ionicons name="help-circle-outline" size={18} color="#8E8E93" />
                        <Text style={[styles.actionText, styles.helpActionText]}>Help</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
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
        padding: 24,
        paddingBottom: 40,
    },
    statusCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
        gap: 14,
    },
    statusIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'rgba(52, 199, 89, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    statusTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#34C759',
    },
    statusDate: {
        fontSize: 13,
        color: '#8E8E93',
        marginTop: 2,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 8,
    },
    infoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 4,
    },
    infoLabel: {
        fontSize: 15,
        color: '#8E8E93',
    },
    infoValue: {
        fontSize: 15,
        fontWeight: '500',
        color: '#1C1C1E',
    },
    infoDivider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E5E5EA',
        marginVertical: 10,
    },
    totalLabel: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    totalValue: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    itemQty: {
        fontSize: 13,
        fontWeight: '700',
        color: '#D17842',
        backgroundColor: 'rgba(209, 120, 66, 0.1)',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    itemName: {
        fontSize: 16,
        color: '#1C1C1E',
        fontWeight: '500',
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    actionButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        paddingVertical: 14,
        gap: 8,
    },
    actionText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#D17842',
    },
    helpActionText: {
        color: '#8E8E93',
    },
});

export default OrderDetailScreen;
