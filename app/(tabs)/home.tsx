import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { FlatList, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CategoryTabs from '../../components/CategoryTabs';
import CoffeeCard from '../../components/CoffeeCard';
import Header from '../../components/Header';
import SpecialBanner from '../../components/SpecialBanner';
import { coffeeData } from '../../constants/coffeeData';

const HomeScreen = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCoffee = coffeeData.filter(item => {
        const matchesCategory = activeCategory === 'All' || item.type === activeCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                <Header />

                <View style={styles.titleContainer}>
                    <Text style={styles.title}>Find the best{'\n'}coffee for you</Text>
                </View>

                <View style={styles.searchContainer}>
                    <Ionicons name="search" size={20} color="#8E8E93" style={styles.searchIcon} />
                    <TextInput
                        placeholder="Search coffee..."
                        placeholderTextColor="#AEAEB2"
                        style={styles.searchInput}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        clearButtonMode="while-editing"
                    />
                </View>

                <CategoryTabs activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

                <FlatList
                    data={filteredCoffee}
                    renderItem={({ item }) => <CoffeeCard item={item} />}
                    keyExtractor={(item) => item.id}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.listContainer}
                    decelerationRate="fast"
                />

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Special for you</Text>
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
        backgroundColor: '#FFFFFF', // Clean white background
    },
    scrollContent: {
        paddingBottom: 100, // Space for tab bar
    },
    titleContainer: {
        paddingHorizontal: 24,
        marginTop: 10,
        marginBottom: 20,
    },
    title: {
        fontSize: 30, // Large iOS title
        color: '#000000',
        fontWeight: '700',
        lineHeight: 38,
        letterSpacing: -0.5,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F7', // iOS Search Bar Gray
        marginHorizontal: 24,
        marginBottom: 24,
        borderRadius: 12, // Compact radius
        paddingHorizontal: 12,
        height: 44, // Standard iOS Button height
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        color: '#000000',
        fontSize: 17,
        fontWeight: '400',
    },
    listContainer: {
        paddingHorizontal: 24,
        gap: 16,
        paddingBottom: 10, // Shadow space
    },
    sectionHeader: {
        paddingHorizontal: 24,
        marginTop: 24,
        marginBottom: 16,
    },
    sectionTitle: {
        color: '#1C1C1E',
        fontSize: 20,
        fontWeight: '700',
        letterSpacing: -0.4,
    },
    bannerWrapper: {
        paddingHorizontal: 24,
    }
});

export default HomeScreen;
