import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { collection, onSnapshot, orderBy, query, Timestamp, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    FlatList,
    ListRenderItemInfo,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth, db } from '../../configs/firebaseConfig';

interface Order {
    id: string; // the short visual one
    rawId: string; // the actual firestore doc id
    items: string;
    status: string;
    total: string;
    statusColor: string;
    time?: string;
    date?: string;
}

const OrdersTab = () => {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');
    const [activeOrders, setActiveOrders] = useState<Order[]>([]);
    const [pastOrders, setPastOrders] = useState<Order[]>([]);

    useEffect(() => {
        const userId = auth.currentUser?.uid || 'guest';

        const ordersRef = collection(db, 'orders');
        const q = query(
            ordersRef,
            where('userId', '==', userId),
            orderBy('createdAt', 'desc')
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const active: Order[] = [];
            const past: Order[] = [];

            snapshot.forEach((doc) => {
                const data = doc.data();

                // Format order ID slightly shortened
                const shortId = doc.id.substring(0, 8).toUpperCase();

                // Map items to simple string
                const itemsStr = (data.items || []).map((i: any) => `${i.name} x${i.quantity}`).join(', ');

                // Format Date
                let timeStr = '';
                let dateStr = '';
                if (data.createdAt) {
                    const date = (data.createdAt as Timestamp).toDate();
                    timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                    dateStr = date.toLocaleDateString();
                }

                // Determine colors
                let statusColor = '#FF9500'; // Default orange (PREPARING)
                if (data.status === 'COMPLETED' || data.status === 'DELIVERED') statusColor = '#34C759';
                if (data.status === 'CANCELLED') statusColor = '#FF3B30';
                if (data.status === 'READY') statusColor = '#007AFF';

                const formattedTotal = new Intl.NumberFormat('en-IN', {
                    style: 'currency',
                    currency: 'INR',
                    maximumFractionDigits: 0,
                }).format(data.finalAmount || 0);

                const order: Order = {
                    id: shortId,
                    rawId: doc.id,
                    items: itemsStr,
                    status: data.status || 'PROCESSING',
                    total: formattedTotal,
                    statusColor,
                    time: timeStr,
                    date: dateStr,
                };

                // Group by status
                if (['PLACED', 'PREPARING', 'READY'].includes(data.status)) {
                    active.push(order);
                } else {
                    past.push(order);
                }
            });

            setActiveOrders(active);
            setPastOrders(past);
        });

        return () => unsubscribe();
    }, []);

    const renderActiveItem = ({ item }: ListRenderItemInfo<Order>) => (
        <TouchableOpacity
            style={styles.orderCard}
            activeOpacity={0.7}
            onPress={() => router.push({ pathname: '/orders/tracking', params: { id: item.rawId } } as any)}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={`Order #${item.id}, ${item.status}, total ${item.total}`}
        >
            <View style={styles.orderHeader}>
                <Text style={styles.orderId}>#{item.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: `${item.statusColor}18` }]}>
                    <View style={[styles.statusDot, { backgroundColor: item.statusColor }]} />
                    <Text style={[styles.statusText, { color: item.statusColor }]}>{item.status}</Text>
                </View>
            </View>
            <Text style={styles.orderItems}>{item.items}</Text>
            <View style={styles.orderFooter}>
                <Text style={styles.orderTotal}>{item.total}</Text>
                <View style={styles.timeRow}>
                    <Ionicons name="time-outline" size={14} color="#8E8E93" />
                    <Text style={styles.timeText}>{item.time}</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    const renderPastItem = ({ item }: ListRenderItemInfo<Order>) => (
        <TouchableOpacity
            style={styles.orderCard}
            activeOpacity={0.7}
            onPress={() => router.push({ pathname: '/orders/detail', params: { id: item.rawId } } as any)}
        >
            <View style={styles.orderHeader}>
                <Text style={styles.orderId}>#{item.id}</Text>
                <View style={[styles.statusBadge, { backgroundColor: `${item.statusColor}18` }]}>
                    <Text style={[styles.statusText, { color: item.statusColor }]}>{item.status}</Text>
                </View>
            </View>
            <Text style={styles.orderItems}>{item.items}</Text>
            <View style={styles.orderFooter}>
                <Text style={styles.orderTotal}>{item.total}</Text>
                <Text style={styles.dateText}>{item.date}</Text>
            </View>
        </TouchableOpacity>
    );

    const currentData = activeTab === 'active' ? activeOrders : pastOrders;
    const hasNoOrders = currentData.length === 0;

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <Text style={styles.headerTitle}>My Orders</Text>

            <View style={styles.tabRow}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'active' && styles.tabActive]}
                    onPress={() => setActiveTab('active')}
                >
                    <Text style={[styles.tabText, activeTab === 'active' && styles.tabTextActive]}>Active</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'past' && styles.tabActive]}
                    onPress={() => setActiveTab('past')}
                >
                    <Text style={[styles.tabText, activeTab === 'past' && styles.tabTextActive]}>Past</Text>
                </TouchableOpacity>
            </View>

            {hasNoOrders ? (
                <View style={styles.emptyContainer}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="receipt-outline" size={60} color="#AEAEB2" />
                    </View>
                    <Text style={styles.emptyTitle}>No orders yet</Text>
                    <Text style={styles.emptySubtitle}>Your order history will appear here.</Text>
                    <TouchableOpacity
                        onPress={() => router.push('/(tabs)/home')}
                        style={styles.shopButton}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.shopButtonText}>Start Ordering</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={currentData}
                    renderItem={activeTab === 'active' ? renderActiveItem : renderPastItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '700',
        color: '#1C1C1E',
        marginHorizontal: 24,
        marginTop: 10,
        marginBottom: 20,
        letterSpacing: -0.5,
    },
    tabRow: {
        flexDirection: 'row',
        marginHorizontal: 24,
        backgroundColor: '#F2F2F7',
        borderRadius: 12,
        padding: 4,
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    tabActive: {
        backgroundColor: '#FFFFFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
        elevation: 2,
    },
    tabText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#8E8E93',
    },
    tabTextActive: {
        color: '#1C1C1E',
    },
    listContent: {
        paddingHorizontal: 24,
        paddingBottom: 120,
    },
    orderCard: {
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
    },
    orderHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    orderId: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
        gap: 6,
    },
    statusDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    orderItems: {
        fontSize: 15,
        color: '#3A3A3C',
        marginBottom: 12,
    },
    orderFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    orderTotal: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    timeText: {
        fontSize: 13,
        color: '#8E8E93',
        fontWeight: '500',
    },
    dateText: {
        fontSize: 13,
        color: '#8E8E93',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        marginTop: -50,
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#F2F2F7',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    emptyTitle: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 16,
        color: '#8E8E93',
        textAlign: 'center',
        marginBottom: 32,
        lineHeight: 22,
    },
    shopButton: {
        backgroundColor: '#1C1C1E',
        paddingVertical: 16,
        paddingHorizontal: 32,
        borderRadius: 16,
        width: '100%',
        alignItems: 'center',
    },
    shopButtonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
});

export default OrdersTab;
