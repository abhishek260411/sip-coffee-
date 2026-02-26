import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CustomModal from '../../components/CustomModal';
import { useCart } from '../../context/CartContext';
import { useProducts } from '../../context/ProductsContext';

const INR_CURRENCY_FORMATTER = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});

const sizes = ['S', 'M', 'L'];
const sugarOptions = ['No', 'Less', 'Normal'];
const iceOptions = ['No', 'Less', 'Normal'];

const ProductDetails = () => {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { addToCart, toggleFavorite, isFavorite } = useCart();
    const { products, isLoading } = useProducts();
    const insets = useSafeAreaInsets();

    const normalizedId = Array.isArray(id) ? id[0] : id;
    const product = products.find(item => item.id.toString() === normalizedId);

    const [selectedSize, setSelectedSize] = useState('M');
    const [selectedSugar, setSelectedSugar] = useState('Normal');
    const [selectedIce, setSelectedIce] = useState('Normal');

    const [modalVisible, setModalVisible] = useState(false);
    const [isAdding, setIsAdding] = useState(false);

    if (isLoading) {
        return <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}><Text>Loading...</Text></View>;
    }

    if (!product) {
        return <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}><Text>Product not found</Text></View>;
    }

    const handleAddToCart = () => {
        if (isAdding) return;
        setIsAdding(true);

        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: selectedSize,
            sugar: selectedSugar,
            ice: selectedIce,
            quantity: 1,
        });
        setModalVisible(true);
        setIsAdding(false);
    };

    const handleModalClose = () => {
        setModalVisible(false);
        router.back();
    };

    const isFav = isFavorite(product.id);

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />

            {/* Full Screen Image Background with Overlay */}
            <View style={[styles.imageContainer, { paddingTop: insets.top }]}>
                <Image source={product.image} style={styles.image} resizeMode="cover" />

                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} activeOpacity={0.8}>
                        <BlurView intensity={30} tint="dark" style={styles.iconButton}>
                            <Ionicons name="arrow-back" size={24} color="#FFF" />
                        </BlurView>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => toggleFavorite(product.id)} activeOpacity={0.8}>
                        <BlurView intensity={30} tint="dark" style={styles.iconButton}>
                            <Ionicons name={isFav ? "heart" : "heart-outline"} size={24} color={isFav ? "#FF3B30" : "#FFF"} />
                        </BlurView>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.contentWrapper}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    <View style={styles.titleSection}>
                        <View style={styles.titleRow}>
                            <View>
                                <Text style={styles.productName}>{product.name}</Text>
                                <Text style={styles.productType}>{product.type}</Text>
                            </View>
                            <View style={styles.ratingBadge}>
                                <Ionicons name="star" size={16} color="#FFD700" />
                                <Text style={styles.ratingText}>{product.rating}</Text>
                                <Text style={styles.ratingCount}>(1.2k)</Text>
                            </View>
                        </View>

                        <View style={styles.tagsRow}>
                            <View style={styles.tag}><Text style={styles.tagText}>Coffee</Text></View>
                            <View style={styles.tag}><Text style={styles.tagText}>Milk</Text></View>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <Text style={styles.sectionTitle}>Description</Text>
                    <Text style={styles.description}>
                        Indulge in the smooth elegance of {product.name}, where rich espresso meets perfectly steamed milk to create a luxurious harmony of flavor.
                    </Text>

                    <Text style={styles.sectionTitle}>Size</Text>
                    <View style={styles.optionsRow}>
                        {sizes.map(size => (
                            <TouchableOpacity
                                key={size}
                                style={[styles.optionButton, selectedSize === size && styles.selectedOption]}
                                onPress={() => setSelectedSize(size)}
                                activeOpacity={0.7}
                                accessible={true}
                                accessibilityRole="button"
                                accessibilityLabel={`Size ${size}`}
                                accessibilityState={{ selected: selectedSize === size }}
                            >
                                <Text style={[styles.optionText, selectedSize === size && styles.selectedOptionText]}>{size}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.sectionTitle}>Sugar</Text>
                    <View style={styles.optionsRow}>
                        {sugarOptions.map(option => (
                            <TouchableOpacity
                                key={option}
                                style={[styles.optionButton, selectedSugar === option && styles.selectedOption]}
                                onPress={() => setSelectedSugar(option)}
                                activeOpacity={0.7}
                                accessible={true}
                                accessibilityRole="button"
                                accessibilityLabel={`${option} sugar`}
                                accessibilityState={{ selected: selectedSugar === option }}
                            >
                                <Text style={[styles.optionText, selectedSugar === option && styles.selectedOptionText]}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.sectionTitle}>Ice</Text>
                    <View style={styles.optionsRow}>
                        {iceOptions.map(option => (
                            <TouchableOpacity
                                key={option}
                                style={[styles.optionButton, selectedIce === option && styles.selectedOption]}
                                onPress={() => setSelectedIce(option)}
                                activeOpacity={0.7}
                                accessible={true}
                                accessibilityRole="button"
                                accessibilityLabel={`${option} ice`}
                                accessibilityState={{ selected: selectedIce === option }}
                            >
                                <Text style={[styles.optionText, selectedIce === option && styles.selectedOptionText]}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>

                {/* Floating Footer */}
                <BlurView intensity={80} tint="light" style={[styles.footer, { paddingBottom: insets.bottom + 20 }]}>
                    <View style={styles.priceContainer}>
                        <Text style={styles.priceLabel}>Price</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                            <Text style={styles.priceValue}>{INR_CURRENCY_FORMATTER.format(product.price)}</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={[styles.cartButton, isAdding && { opacity: 0.7 }]}
                        onPress={handleAddToCart}
                        activeOpacity={0.8}
                        disabled={isAdding}
                        accessible={true}
                        accessibilityRole="button"
                        accessibilityLabel={`Add ${product.name} to cart`}
                    >
                        <Text style={styles.cartButtonText}>
                            {isAdding ? 'Adding...' : 'Add to Cart'}
                        </Text>
                    </TouchableOpacity>
                </BlurView>
            </View>

            <CustomModal
                visible={modalVisible}
                onClose={handleModalClose}
                title="Success!"
                message={`${product.name} has been added to your cart.`}
                type="success"
            />
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    imageContainer: {
        height: '45%',
        width: '100%',
        position: 'relative',
    },
    image: {
        ...StyleSheet.absoluteFillObject,
        width: '100%',
        height: '100%',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        marginTop: 10,
    },
    iconButton: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden',
    },
    contentWrapper: {
        flex: 1,
        marginTop: -32,
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        overflow: 'hidden',
    },
    scrollContent: {
        paddingTop: 32,
        paddingHorizontal: 24,
        paddingBottom: 120,
    },
    titleSection: {
        marginBottom: 20,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    productName: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    productType: {
        fontSize: 14,
        color: '#8E8E93',
        fontWeight: '500',
    },
    ratingBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
        gap: 4,
    },
    ratingText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    ratingCount: {
        fontSize: 12,
        color: '#8E8E93',
    },
    tagsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    tag: {
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 100,
        backgroundColor: '#F2F2F7',
    },
    tagText: {
        color: '#8E8E93',
        fontSize: 13,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#F2F2F7',
        marginVertical: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 12,
        marginTop: 8,
    },
    description: {
        fontSize: 15,
        lineHeight: 24,
        color: '#3A3A3C',
        marginBottom: 20,
    },
    optionsRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
        marginBottom: 20,
    },
    optionButton: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 12,
        backgroundColor: '#F2F2F7',
        minWidth: 80,
        alignItems: 'center',
    },
    selectedOption: {
        backgroundColor: '#1A1A1A',
    },
    optionText: {
        color: '#1C1C1E',
        fontWeight: '600',
        fontSize: 15,
    },
    selectedOptionText: {
        color: '#FFFFFF',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0,0,0,0.05)',
    },
    priceContainer: {
        justifyContent: 'center',
    },
    priceLabel: {
        fontSize: 12,
        color: '#8E8E93',
        marginBottom: 2,
    },
    currency: {
        fontSize: 20,
        fontWeight: '700',
        color: '#D17842',
        marginRight: 2,
    },
    priceValue: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    cartButton: {
        backgroundColor: '#1A1A1A',
        paddingHorizontal: 32,
        paddingVertical: 16,
        borderRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    cartButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default ProductDetails;
