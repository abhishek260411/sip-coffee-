import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { collection, getDocs } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { db } from '../../configs/firebaseConfig';
import { useCart } from '../../context/CartContext';

const DEFAULT_COUPONS = [
    { code: 'WELCOME50', discount: '50% off', description: 'First order discount', minOrder: 200 },
    { code: 'COFFEE20', discount: '₹20 off', description: 'On orders above ₹300', minOrder: 300 },
    { code: 'SIPFREE', discount: 'Free Delivery', description: 'On all orders', minOrder: 0 },
];

const CouponScreen = () => {
    const router = useRouter();
    const { cartTotal } = useCart();
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
    const [coupons, setCoupons] = useState(DEFAULT_COUPONS);

    useEffect(() => {
        const fetchCoupons = async () => {
            try {
                const snapshot = await getDocs(collection(db, 'coupons'));
                if (!snapshot.empty) {
                    const loaded = snapshot.docs.map(doc => {
                        const d = doc.data();
                        return {
                            code: d.code || doc.id,
                            discount: d.discount || d.discountValue ? `₹${d.discountValue} off` : 'Discount',
                            description: d.description || '',
                            minOrder: d.minOrderAmount || d.minOrder || 0,
                        };
                    });
                    setCoupons(loaded);
                }
            } catch (err) {
                // Fall back to defaults silently
                console.log('Using default coupons');
            }
        };
        fetchCoupons();
    }, []);

    const handleApply = (code: string) => {
        const coupon = coupons.find(c => c.code === code.toUpperCase());

        if (!coupon) {
            Alert.alert('Invalid Coupon', 'The coupon code you entered is not valid.');
            return;
        }

        if (cartTotal < coupon.minOrder) {
            const formattedMinOrder = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(coupon.minOrder);
            Alert.alert('Minimum Order Required', `This coupon requires a minimum order of ${formattedMinOrder}.`);
            return;
        }

        setAppliedCoupon(code.toUpperCase());
        setCouponCode(code.toUpperCase());
        Alert.alert('Success', 'Coupon applied successfully!');
    };

    const handleProceed = () => {
        router.push('/checkout/payment-method' as any);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Order Checkout</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>Apply Coupon</Text>
                <View style={styles.inputRow}>
                    <View style={styles.inputContainer}>
                        <Ionicons name="pricetag-outline" size={20} color="#8E8E93" />
                        <TextInput
                            style={styles.input}
                            placeholder="Enter coupon code"
                            placeholderTextColor="#C7C7CC"
                            value={couponCode}
                            onChangeText={setCouponCode}
                            autoCapitalize="characters"
                        />
                    </View>
                    <TouchableOpacity
                        style={[styles.applyButton, couponCode ? styles.applyButtonActive : null]}
                        onPress={() => handleApply(couponCode)}
                        disabled={!couponCode}
                    >
                        <Text style={[styles.applyButtonText, !couponCode && styles.applyButtonTextDisabled]}>Apply</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.sectionTitle}>Available Coupons</Text>

                {coupons.map((coupon, index) => (
                    <View
                        key={`${coupon.code}-${index}`}
                        style={[styles.couponCard, appliedCoupon === coupon.code && styles.couponCardActive]}
                        accessible={true}
                        accessibilityRole="button"
                        accessibilityLabel={`${coupon.code}, ${coupon.discount}, ${coupon.description}`}
                        accessibilityHint="Double tap to apply this coupon"
                    >
                        <View style={styles.couponLeft}>
                            <View style={styles.discountBadge}>
                                <Text style={styles.discountText}>{coupon.discount}</Text>
                            </View>
                            <View style={styles.couponInfo}>
                                <Text style={styles.couponCode}>{coupon.code}</Text>
                                <Text style={styles.couponDescription}>{coupon.description}</Text>
                                {coupon.minOrder > 0 && (
                                    <Text style={styles.couponMin}>Min. order {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(coupon.minOrder)}</Text>
                                )}
                            </View>
                        </View>
                        <TouchableOpacity
                            style={[
                                styles.couponApplyButton,
                                appliedCoupon === coupon.code && styles.couponAppliedButton,
                            ]}
                            onPress={() => handleApply(coupon.code)}
                            accessibilityLabel={appliedCoupon === coupon.code ? 'Coupon applied' : 'Apply coupon'}
                        >
                            <Text
                                style={[
                                    styles.couponApplyText,
                                    appliedCoupon === coupon.code && styles.couponAppliedText,
                                ]}
                            >
                                {appliedCoupon === coupon.code ? 'Applied' : 'Apply'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.proceedButton}
                    onPress={handleProceed}
                    activeOpacity={0.8}
                >
                    <Text style={styles.proceedButtonText}>Proceed to Payment</Text>
                    <Ionicons name="arrow-forward" size={18} color="#FFFFFF" />
                </TouchableOpacity>
            </View>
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
    inputRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    inputContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 50,
        gap: 10,
    },
    input: {
        flex: 1,
        fontSize: 17,
        color: '#1C1C1E',
        fontWeight: '600',
        letterSpacing: 1,
    },
    applyButton: {
        backgroundColor: '#E5E5EA',
        borderRadius: 12,
        paddingHorizontal: 20,
        justifyContent: 'center',
    },
    applyButtonActive: {
        backgroundColor: '#1C1C1E',
    },
    applyButtonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#FFFFFF',
    },
    applyButtonTextDisabled: {
        color: '#AEAEB2',
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 120, // Increased for footer space
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 16,
    },
    couponCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    couponCardActive: {
        borderColor: '#34C759',
        backgroundColor: 'rgba(52, 199, 89, 0.05)',
    },
    couponLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
        gap: 12,
    },
    discountBadge: {
        backgroundColor: '#D17842',
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 6,
    },
    discountText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#FFFFFF',
    },
    couponInfo: {
        flex: 1,
    },
    couponCode: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1C1C1E',
        letterSpacing: 0.5,
        marginBottom: 2,
    },
    couponDescription: {
        fontSize: 13,
        color: '#8E8E93',
    },
    couponMin: {
        fontSize: 11,
        color: '#AEAEB2',
        marginTop: 2,
    },
    couponApplyButton: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
    },
    couponAppliedButton: {
        backgroundColor: '#34C759',
    },
    couponApplyText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#D17842',
    },
    couponAppliedText: {
        color: '#FFFFFF',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: 40,
        backgroundColor: '#FFFFFF',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#C6C6C8',
    },
    proceedButton: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        height: 56,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    proceedButtonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
});

export default CouponScreen;
