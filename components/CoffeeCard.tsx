import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { Link } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { Colors } from '../constants/Colors';
import { Coffee } from '../context/CartContext';

interface CoffeeCardProps {
    item: Coffee;
}

const CoffeeCard = ({ item }: CoffeeCardProps) => {
    const { width } = useWindowDimensions();
    const cardWidth = (width - 48) / 2;


    return (
        <Link href={`/product/${item.id}`} asChild>
            <TouchableOpacity activeOpacity={0.7} style={[styles.cardContainer, { width: cardWidth }]}>
                <View style={styles.imageContainer}>
                    <Image source={item.image} style={styles.image} resizeMode="cover" />

                    {/* Glassmorphism Rating Badge */}
                    <View style={styles.ratingWrapper}>
                        <BlurView intensity={30} tint="dark" style={styles.ratingBlur}>
                            <Ionicons name="star" size={10} color="#FFD700" />
                            <Text style={styles.ratingText}>{item.rating}</Text>
                        </BlurView>
                    </View>
                </View>

                <View style={styles.detailsContainer}>
                    <View style={styles.textContainer}>
                        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                        <Text style={styles.subtitle} numberOfLines={1}>{item.type}</Text>
                    </View>

                    <View style={styles.footer}>
                        <View style={styles.priceContainer}>
                            <Text style={styles.currency}>₹</Text>
                            <Text style={styles.price}>{item.price}</Text>
                        </View>

                        <TouchableOpacity style={styles.addButton} onPress={() => console.log('Add to cart:', item.name)}>
                            <Ionicons name="add" size={20} color={Colors.white} />
                        </TouchableOpacity>
                    </View>
                </View>
            </TouchableOpacity>
        </Link>
    );
};

const styles = StyleSheet.create({
    cardContainer: {
        backgroundColor: Colors.white,
        borderRadius: 24,
        padding: 8,
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.08,
        shadowRadius: 10,
        elevation: 4,
        marginBottom: 16,
    },
    imageContainer: {
        width: '100%',
        aspectRatio: 1,
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
        marginBottom: 10,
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
    currency: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.primary,
    },
    price: {
        fontSize: 17,
        fontWeight: '700',
        color: '#1A1A1A',
    },
    addButton: {
        backgroundColor: '#1A1A1A', // Premium black button
        width: 36,
        height: 36,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
});

export default CoffeeCard;
