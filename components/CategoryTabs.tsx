import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface CategoryTabsProps {
    activeCategory: string;
    setActiveCategory: (category: string) => void;
}

const CATEGORIES = ['Hot Coffee', 'Cold Coffee', 'Signature', 'Snacks', 'Desserts'];

const CategoryTabs = ({ activeCategory, setActiveCategory }: CategoryTabsProps) => {
    const categories = CATEGORIES;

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
        marginBottom: 24,
    },
    scrollContainer: {
        paddingHorizontal: 24,
        gap: 12,
    },
    tab: {
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 24,
    },
    inactiveTab: {
        backgroundColor: '#F2F2F7',
    },
    activeTab: {
        backgroundColor: '#1A1A1A',
        transform: [{ scale: 1.02 }],
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
        letterSpacing: -0.2,
    },
    inactiveTabText: {
        color: '#8E8E93',
    },
    activeTabText: {
        color: Colors.white,
    },
});

export default CategoryTabs;
