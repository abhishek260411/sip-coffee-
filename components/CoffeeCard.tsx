import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/Colors';
import { Coffee, useCart } from '../context/CartContext';

const INR_CURRENCY_FORMATTER = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
});

interface CoffeeCardProps {
    item: Coffee;
}

const CoffeeCard = ({ item }: { item: Coffee }) => {
    const { addToCart } = useCart();

    const handleAddToCart = () => {
        addToCart({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            size: 'M', // default size
            sugar: 'Normal', // default sugar
            ice: 'Normal', // default ice
            quantity: 1,
        });
    };

    const formattedPrice = INR_CURRENCY_FORMATTER.format(item.price);

    return (
        <Link href={`/product/${item.id}`} asChild>
            <Pressable
                style={({ pressed }) => [
                    styles.cardContainer,
                    { opacity: pressed ? 0.9 : 1 }
                ]}
                accessible={true}
                accessibilityRole="link"
                accessibilityLabel={`${item.name}, ${item.type}, price ${formattedPrice}`}
                accessibilityHint="Double tap to view product details"
            >
                <View style={styles.imageContainer}>
                    <Image source={item.image} style={styles.image} resizeMode="cover" />

                    {/* Glassmorphism Rating Badge */}
                    <View style={styles.ratingWrapper}>
                        <View style={styles.ratingBlur}>
                            <Ionicons name="star" size={8} color="#FFD700" />
                            <Text style={styles.ratingText}>{item.rating}</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.detailsContainer}>
                    <View style={styles.textContainer}>
                        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.subtitle} numberOfLines={1}>{item.type}</Text>
                    </View>

                    <View style={styles.footer}>
                        <View style={styles.priceContainer}>
                            <Text style={styles.price}>{formattedPrice}</Text>
                        </View>
                        <Pressable
                            style={({ pressed }) => [
                                styles.addButton,
                                { opacity: pressed ? 0.8 : 1 }
                            ]}
                            onPress={handleAddToCart}
                            accessible={true}
                            accessibilityRole="button"
                            accessibilityLabel="Add to cart"
                            accessibilityHint={`Adds ${item.name} to your cart`}
                        >
                            <Ionicons name="add" size={16} color={Colors.white} />
                        </Pressable>
                    </View>
                </View>
            </Pressable>
        </Link>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        width: 156, // Fixed standard size
        backgroundColor: Colors.white,
        borderRadius: 20,
        padding: 6,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: 8,
    },
    imageContainer: {
        width: '100%',
        height: 140, // Fixed height to prevent vertical stretching
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        marginBottom: 6,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    ratingWrapper: {
        position: 'absolute',
        top: 8,
        right: 8,
        overflow: 'hidden',
        borderRadius: 12,
    },
    ratingBlur: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        gap: 4,
        backgroundColor: 'rgba(0,0,0,0.2)', // Fallback for android
    },
    ratingText: {
        color: Colors.white,
        fontSize: 10,
        fontWeight: '700',
    },
    detailsContainer: {
        paddingHorizontal: 4,
        paddingBottom: 4,
    },
    textContainer: {
        marginBottom: 12,
    },
    name: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1A1A1A',
        marginBottom: 2,
        letterSpacing: -0.3,
    },
    subtitle: {
        fontSize: 11,
        color: '#8E8E93',
        fontWeight: '500',
        letterSpacing: -0.1,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 2,
    },
    price: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    addButton: {
        backgroundColor: '#1A1A1A',
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
});

export default CoffeeCard;
