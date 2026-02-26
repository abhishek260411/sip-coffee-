import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, FlatList, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryTabs from '../../components/CategoryTabs';
import CoffeeCard from '../../components/CoffeeCard';
import Header from '../../components/Header';
import SpecialBanner from '../../components/SpecialBanner';
import { useProducts } from '../../context/ProductsContext';

const HomeScreen = () => {
    const router = useRouter();
    const { products, isLoading } = useProducts();
    const [activeCategory, setActiveCategory] = useState('Hot Coffee');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCoffee = products.filter(item => {
        const matchesCategory = activeCategory === 'All' || item.type === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <View style={styles.topSection}>
                    <Header />
                    <View style={styles.titleContainer}>
                        <Text style={styles.title}>Coffee For You</Text>
                    </View>
                </View>

                <View style={styles.searchContainer}>
                    <View style={styles.searchBar}>
                        <Ionicons name="search" size={20} color="#8E8E93" />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search for coffee..."
                            placeholderTextColor="#C7C7CC"
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            onSubmitEditing={() => searchQuery.length > 0 && router.push({ pathname: '/menu', params: { search: searchQuery } } as any)}
                        />
                    </View>
                    <TouchableOpacity style={styles.filterButton} accessibilityLabel="Filter items" accessibilityRole="button">
                        <Ionicons name="options-outline" size={20} color="#FFFFFF" />
                    </TouchableOpacity>
                </View>

                <CategoryTabs activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Featured Items</Text>
                    <TouchableOpacity onPress={() => router.push('/menu')} accessibilityLabel="See all featured items" accessibilityRole="button">
                        <Text style={styles.seeAll}>See All</Text>
                    </TouchableOpacity>
                </View>

                {isLoading ? (
                    <View style={styles.emptyContainer}>
                        <ActivityIndicator size="large" color="#D17842" />
                    </View>
                ) : (
                    <FlatList
                        data={filteredCoffee}
                        renderItem={({ item }) => <CoffeeCard item={item} />}
                        keyExtractor={(item) => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.listContainer}
                        decelerationRate="fast"
                        ListEmptyComponent={
                            <View style={styles.emptyContainer}>
                                <Text style={styles.emptyText}>No matching items</Text>
                            </View>
                        }
                    />
                )}

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Daily Promotions</Text>
                </View>
                <View style={styles.bannerWrapper}>
                    <SpecialBanner />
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
    scrollContent: {
        paddingBottom: 110,
    },
    topSection: {
        marginBottom: 8,
    },
    titleContainer: {
        paddingHorizontal: 24,
        marginTop: 4,
    },
    title: {
        fontSize: 28,
        color: '#1C1C1E',
        fontWeight: '700',
        letterSpacing: -0.8,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginVertical: 16,
        gap: 12,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        borderRadius: 14,
        paddingHorizontal: 12,
        height: 44,
        gap: 8,
    },
    filterButton: {
        width: 44,
        height: 44,
        backgroundColor: '#1C1C1E',
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    searchInput: {
        flex: 1,
        fontSize: 15,
        color: '#1C1C1E',
    },
    listContainer: {
        paddingHorizontal: 24,
        gap: 12,
        paddingBottom: 8,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        paddingHorizontal: 24,
        marginTop: 16,
        marginBottom: 10,
    },
    sectionTitle: {
        color: '#1C1C1E',
        fontSize: 13,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        opacity: 0.6,
    },
    seeAll: {
        fontSize: 14,
        color: '#D17842',
        fontWeight: '600',
    },
    bannerWrapper: {
        paddingHorizontal: 24,
    },
    emptyContainer: {
        width: 300,
        height: 180,
        alignItems: 'center',
        justifyContent: 'center',
    },
    emptyText: {
        fontSize: 15,
        color: '#8E8E93',
    },
});

export default HomeScreen;
