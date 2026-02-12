import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

const categories = ['All', 'Hot Coffee', 'Cold Coffee', 'Milk Coffee', 'Espresso'];

interface CategoryTabsProps {
    activeCategory: string;
    setActiveCategory: (category: string) => void;
}

const CategoryTabs = ({ activeCategory, setActiveCategory }: CategoryTabsProps) => {
    return (
        <View style={styles.container}>
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContainer}
            >
                {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                        <TouchableOpacity
                            key={category}
                            style={[
                                styles.tab,
                                isActive ? styles.activeTab : styles.inactiveTab,
                            ]}
                            onPress={() => setActiveCategory(category)}
                            activeOpacity={0.7}
                        >
                            <Text
                                style={[
                                    styles.tabText,
                                    isActive ? styles.activeTabText : styles.inactiveTabText,
                                ]}
                            >
                                {category}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 24, // Increased spacing from top elements
    },
    scrollContainer: {
        paddingHorizontal: 24, // Match screen padding
        gap: 12,
    },
    tab: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 24,
        borderCurve: 'continuous', // iOS style
    },
    inactiveTab: {
        backgroundColor: '#F2F2F7', // iOS system gray 6
    },
    activeTab: {
        backgroundColor: '#1A1A1A', // Premium Black
        transform: [{ scale: 1.02 }], // Subtle pop
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        letterSpacing: -0.2,
    },
    inactiveTabText: {
        color: '#8E8E93', // iOS system gray
    },
    activeTabText: {
        color: Colors.white,
    },
});

export default CategoryTabs;
