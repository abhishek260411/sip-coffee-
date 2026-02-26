import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomModal from '../../components/CustomModal';
import { Colors } from '../../constants/Colors';
import { CartItem, useCart } from '../../context/CartContext';

const INR_CURRENCY_FORMATTER = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});

const CartScreen = () => {
    const { cart, removeFromCart, cartTotal } = useCart();
    const router = useRouter();

    const [modalVisible, setModalVisible] = useState(false);
    const [itemToRemove, setItemToRemove] = useState<CartItem | null>(null);

    const handleRemovePress = (item: CartItem) => {
        setItemToRemove(item);
        setModalVisible(true);
    };

    const confirmRemoveItem = () => {
        if (itemToRemove) {
            removeFromCart(itemToRemove.id, itemToRemove.size, itemToRemove.sugar, itemToRemove.ice);
        }
        setModalVisible(false);
        setItemToRemove(null);
    };

    const renderItem = ({ item }: { item: CartItem }) => (
        <View style={styles.cartItem}>
            <Image source={item.image} style={styles.itemImage} resizeMode="cover" />

            <View style={styles.itemInfo}>
                <View style={styles.itemHeader}>
                    <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
                    <TouchableOpacity
                        onPress={() => handleRemovePress(item)}
                        style={styles.removeButton}
                        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    >
                        <Ionicons name="trash-outline" size={20} color="#FF3B30" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.itemDetails}>{item.size} · {item.sugar} · {item.ice}</Text>

                <View style={styles.priceRow}>
                    <Text style={styles.itemPrice} numberOfLines={1}>
                        {INR_CURRENCY_FORMATTER.format(item.price)}
                    </Text>
                    <View style={styles.quantityBadge}>
                        <Text style={styles.quantityText}>x{item.quantity}</Text>
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            {cart.length === 0 ? (
                <View style={{ flex: 1 }}>
                    <Text style={styles.headerTitle}>My Cart</Text>
                    <View style={styles.centerContent}>
                        <View style={styles.iconCircle}>
                            <Ionicons name="cart-outline" size={60} color="#AEAEB2" />
                        </View>
                        <Text style={styles.emptyTitle}>Your cart is empty</Text>
                        <Text style={styles.emptySubtitle}>Looks like you haven&apos;t added anything yet.</Text>
                        <TouchableOpacity onPress={() => router.push('/(tabs)/home')} style={styles.shopButton} activeOpacity={0.8}>
                            <Text style={styles.shopButtonText}>Start Shopping</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            ) : (
                <>
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Text style={styles.headerTitle}>My Cart</Text>
                        {cart.map((item, index) => (
                            <View key={`${item.id}-${item.size}-${item.sugar}-${item.ice}-${index}`}>
                                {renderItem({ item })}
                            </View>
                        ))}
                    </ScrollView>

                    <View style={styles.footerContainer}>
                        <BlurView intensity={80} tint="light" style={styles.footerBlur}>
                            <View style={styles.totalRow}>
                                <Text style={styles.totalLabel}>Total Amount</Text>
                                <Text style={styles.totalPrice}>
                                    {INR_CURRENCY_FORMATTER.format(cartTotal)}
                                </Text>
                            </View>
                            <TouchableOpacity
                                style={styles.checkoutButton}
                                activeOpacity={0.8}
                                onPress={() => router.push('/checkout/coupon' as any)}
                            >
                                <Text style={styles.checkoutText}>Checkout</Text>
                            </TouchableOpacity>
                        </BlurView>
                    </View>
                </>
            )}

            <CustomModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                title="Remove Item?"
                message={`Are you sure you want to remove ${itemToRemove?.name}?`}
                type="info"
                primaryText="Remove"
                secondaryText="Keep"
                onSecondaryPress={() => setModalVisible(false)}
                onPrimaryPress={confirmRemoveItem}
            />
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
    scrollContent: {
        paddingBottom: 250, // Enough space for footer
    },
    cartItem: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        marginBottom: 24,
        alignItems: 'center',
        marginHorizontal: 24,
    },
    itemImage: {
        width: 90,
        height: 90,
        borderRadius: 16,
        backgroundColor: '#F2F2F7',
    },
    itemInfo: {
        flex: 1,
        marginLeft: 16,
        height: 90,
        justifyContent: 'space-between',
        paddingVertical: 2,
    },
    itemHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    itemName: {
        fontSize: 17,
        fontWeight: '600',
        color: '#1C1C1E',
        flex: 1,
        marginRight: 10,
    },
    removeButton: {
        opacity: 0.7,
    },
    itemDetails: {
        fontSize: 13,
        color: '#8E8E93',
        marginTop: -4,
    },
    priceRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    itemPrice: {
        fontSize: 17,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    quantityBadge: {
        backgroundColor: '#F2F2F7',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    quantityText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    // Footer styles
    footerContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    footerBlur: {
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 110, // Increased to clear the floating TabBar (90px height + spacing)
        borderTopWidth: 0.5,
        borderTopColor: 'rgba(0,0,0,0.1)',
        gap: 20,
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    totalLabel: {
        fontSize: 16,
        color: '#8E8E93',
        fontWeight: '500',
    },
    totalPrice: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    checkoutButton: {
        backgroundColor: '#1C1C1E',
        borderRadius: 20,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    checkoutText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
    // Empty State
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
        backgroundColor: Colors.primary,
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
    centerContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        marginTop: -50,
    },
});

export default CartScreen;
