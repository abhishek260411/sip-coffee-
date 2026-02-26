import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { auth, db } from '../../configs/firebaseConfig';

const RewardsScreen = () => {
    const router = useRouter();
    const [points, setPoints] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchPoints = async () => {
            try {
                const userId = auth.currentUser?.uid || 'guest';
                const q = query(
                    collection(db, 'loyalty_transactions'),
                    where('userId', '==', userId)
                );
                const snapshot = await getDocs(q);
                let total = 0;
                snapshot.forEach(doc => {
                    total += doc.data().points || 0;
                });
                setPoints(total);
            } catch (err) {
                console.log('Could not fetch loyalty points:', err);
                setPoints(0);
            } finally {
                setIsLoading(false);
            }
        };
        fetchPoints();
    }, []);

    const tier = points >= 500 ? 'Gold' : points >= 200 ? 'Silver' : 'Bronze';
    const currentTierCeiling = points >= 500 ? 500 : points >= 200 ? 500 : 200;
    const nextTierPoints = points >= 500 ? 0 : points >= 200 ? 500 - points : 200 - points;
    const nextTierName = points >= 500 ? 'Gold (Max)' : points >= 200 ? 'Gold' : 'Silver';

    const getAccessibilityLabel = () => {
        if (isLoading) return 'Loading rewards';
        if (nextTierPoints === 0) return `You reached the highest tier! You have ${points} points.`;
        return `You have ${points} points, ${tier} tier. ${nextTierPoints} points to ${nextTierName} tier`;
    };

    const handleRedeem = (reward: any) => {
        Alert.alert(
            'Redeem Reward',
            `Are you sure you want to redeem "${reward.name}" for ${reward.points} points?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Redeem',
                    onPress: () => {
                        setPoints(prev => prev - reward.points);
                        Alert.alert('Success', `You've successfully redeemed ${reward.name}!`);
                    }
                }
            ]
        );
    };

    const rewards = [
        { id: '1', name: 'Free Espresso', points: 100, icon: 'cafe' },
        { id: '2', name: `${new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(50)} Off`, points: 200, icon: 'pricetag' },
        { id: '3', name: 'Free Pastry', points: 350, icon: 'nutrition' },
        { id: '4', name: 'Buy 1 Get 1', points: 500, icon: 'gift' },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Rewards</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Points Card */}
                <View style={styles.pointsCard} accessible={true} accessibilityLabel={getAccessibilityLabel()}>
                    <View style={styles.pointsTop}>
                        <View>
                            <Text style={styles.pointsLabel}>Your Points</Text>
                            <Text style={styles.pointsValue}>{points}</Text>
                        </View>
                        <View style={styles.tierBadge}>
                            <Ionicons name="shield-checkmark" size={16} color="#D17842" />
                            <Text style={styles.tierText}>{tier}</Text>
                        </View>
                    </View>
                    <View style={styles.progressBar}>
                        <View style={[styles.progressFill, { width: `${Math.min((points / currentTierCeiling) * 100, 100)}%` }]} />
                    </View>
                    <Text style={styles.progressText}>{nextTierPoints > 0 ? `${nextTierPoints} points to ${nextTierName} tier` : 'You reached the highest tier!'}</Text>
                </View>

                {/* How it works */}
                <View style={styles.howSection}>
                    <Text style={styles.sectionTitle}>How It Works</Text>
                    <View style={styles.stepsRow}>
                        <View style={styles.stepItem}>
                            <View style={[styles.stepIcon, { backgroundColor: 'rgba(0,122,255,0.1)' }]}>
                                <Ionicons name="cart" size={20} color="#007AFF" />
                            </View>
                            <Text style={styles.stepLabel}>Order</Text>
                        </View>
                        <Ionicons name="arrow-forward" size={16} color="#C7C7CC" />
                        <View style={styles.stepItem}>
                            <View style={[styles.stepIcon, { backgroundColor: 'rgba(209,120,66,0.1)' }]}>
                                <Ionicons name="star" size={20} color="#D17842" />
                            </View>
                            <Text style={styles.stepLabel}>Earn</Text>
                        </View>
                        <Ionicons name="arrow-forward" size={16} color="#C7C7CC" />
                        <View style={styles.stepItem}>
                            <View style={[styles.stepIcon, { backgroundColor: 'rgba(52,199,89,0.1)' }]}>
                                <Ionicons name="gift" size={20} color="#34C759" />
                            </View>
                            <Text style={styles.stepLabel}>Redeem</Text>
                        </View>
                    </View>
                </View>

                {/* Rewards list */}
                <Text style={styles.sectionTitle}>Redeem Rewards</Text>
                {rewards.map((reward) => (
                    <View key={reward.id} style={styles.rewardCard}>
                        <View style={styles.rewardIcon}>
                            <Ionicons name={reward.icon as any} size={22} color="#D17842" />
                        </View>
                        <View style={styles.rewardInfo}>
                            <Text style={styles.rewardName}>{reward.name}</Text>
                            <Text style={styles.rewardPoints}>{reward.points} points</Text>
                        </View>
                        <TouchableOpacity
                            style={[styles.redeemButton, points >= reward.points && styles.redeemButtonActive]}
                            disabled={points < reward.points}
                            onPress={() => handleRedeem(reward)}
                        >
                            <Text style={[styles.redeemText, points >= reward.points && styles.redeemTextActive]}>
                                Redeem
                            </Text>
                        </TouchableOpacity>
                    </View>
                ))}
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
    pointsCard: {
        backgroundColor: '#1C1C1E',
        borderRadius: 20,
        padding: 24,
        marginBottom: 24,
    },
    pointsTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    pointsLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 4,
    },
    pointsValue: {
        fontSize: 40,
        color: '#FFFFFF',
        fontWeight: '700',
    },
    tierBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(209, 120, 66, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
        gap: 6,
    },
    tierText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#D17842',
    },
    progressBar: {
        height: 6,
        backgroundColor: 'rgba(255,255,255,0.15)',
        borderRadius: 3,
        marginBottom: 8,
    },
    progressFill: {
        height: 6,
        backgroundColor: '#D17842',
        borderRadius: 3,
    },
    progressText: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.5)',
    },
    howSection: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 12,
    },
    stepsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        gap: 16,
    },
    stepItem: {
        alignItems: 'center',
        gap: 8,
    },
    stepIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    stepLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    rewardCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        padding: 14,
        marginBottom: 10,
        gap: 14,
    },
    rewardIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'rgba(209, 120, 66, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    rewardInfo: {
        flex: 1,
    },
    rewardName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1C1C1E',
        marginBottom: 2,
    },
    rewardPoints: {
        fontSize: 13,
        color: '#8E8E93',
    },
    redeemButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
        backgroundColor: '#F2F2F7',
    },
    redeemButtonActive: {
        backgroundColor: '#D17842',
    },
    redeemText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#C7C7CC',
    },
    redeemTextActive: {
        color: '#FFFFFF',
    },
});

export default RewardsScreen;
