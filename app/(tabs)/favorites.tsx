import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    ActivityIndicator,
    FlatList,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CoffeeCard from '../../components/CoffeeCard';
import { useCart } from '../../context/CartContext';
import { useProducts } from '../../context/ProductsContext';

const FavoritesScreen = () => {
    const { favorites } = useCart();
    const router = useRouter();
    const { products, isLoading, error } = useProducts();

    const safeProducts = products ?? [];
    const safeFavorites = favorites ?? [];

    const favoriteCoffees = safeProducts.filter(item => safeFavorites.includes(item.id));

    if (error) {
        return (
            <SafeAreaView style={styles.container} edges={['top']}>
                <StatusBar barStyle="dark-content" />
                <View style={[styles.emptyContainer, { marginTop: 0 }]}>
                    <Ionicons name="alert-circle-outline" size={80} color="#FF3B30" />
                    <Text style={styles.emptyTitle}>Error loading products</Text>
                    <Text style={styles.emptySubtitle}>
                        {error instanceof Error ? error.message : String(error)}
                    </Text>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <Text style={styles.headerTitle}>Favorites</Text>

            {isLoading ? (
                <View style={styles.emptyContainer}>
                    <ActivityIndicator size="large" color="#D17842" />
                    <Text style={[styles.emptySubtitle, { marginTop: 12 }]}>Loading favorites...</Text>
                </View>
            ) : favoriteCoffees.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="heart-dislike-outline" size={60} color="#AEAEB2" />
                    </View>
                    <Text style={styles.emptyTitle}>No favorites yet</Text>
                    <Text style={styles.emptySubtitle}>Start exploring and save your favorite coffees here.</Text>
                    <TouchableOpacity onPress={() => router.push('/(tabs)/home')} style={styles.shopButton} activeOpacity={0.8}>
                        <Text style={styles.shopButtonText}>Explore Coffees</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <FlatList
                    data={favoriteCoffees}
                    renderItem={({ item }) => (
                        <View style={styles.cardWrapper}>
                            <CoffeeCard item={item} />
                        </View>
                    )}
                    keyExtractor={(item) => item.id.toString()}
                    numColumns={2}
                    contentContainerStyle={styles.listContainer}
                    columnWrapperStyle={styles.columnWrapper}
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
    listContainer: {
        paddingHorizontal: 24,
        paddingBottom: 120,
    },
    columnWrapper: {
        justifyContent: 'space-between',
        gap: 16,
    },
    cardWrapper: {
        flex: 1,
        maxWidth: '48%',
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
        backgroundColor: '#1C1C1E', // Using black for action button here to vary slightly or can use primary color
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

export default FavoritesScreen;
