import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';

const notifications = [
    { id: '1', title: 'Order successful', message: 'Your coffee is on the way!', time: 'Now', read: false },
    { id: '2', title: '50% off on first order', message: 'Use code WELCOME50', time: '1h ago', read: false },
    { id: '3', title: 'New nearby store', message: 'Check out our new location in downtown.', time: '1d ago', read: true },
];

const NotificationsScreen = () => {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton} accessibilityLabel="Back" accessibilityRole="button">
                    <Ionicons name="arrow-back" size={24} color={Colors.text} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Notifications</Text>
            </View>

            <FlatList
                data={notifications}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                renderItem={({ item }) => (
                    <View style={[styles.notificationItem, !item.read && styles.unreadItem]}>
                        <View style={styles.iconContainer}>
                            <Ionicons
                                name={item.title.includes('Order') ? "cube" : "pricetag"}
                                size={24}
                                color={Colors.primary}
                            />
                        </View>
                        <View style={styles.contentContainer}>
                            <Text style={[styles.title, !item.read && styles.unreadTitle]}>{item.title}</Text>
                            <Text style={[styles.message, !item.read && styles.unreadMessage]}>{item.message}</Text>
                            <Text style={styles.time}>{item.time}</Text>
                        </View>
                        {!item.read && <View style={styles.dot} />}
                    </View>
                )}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.dark,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: Colors.darkLight,
    },
    backButton: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.text,
        marginLeft: 20,
    },
    listContainer: {
        padding: 20,
    },
    notificationItem: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: Colors.darkLight,
        borderRadius: 15,
        marginBottom: 15,
        alignItems: 'center',
    },
    unreadItem: {
        backgroundColor: Colors.white,
        borderLeftWidth: 4,
        borderLeftColor: Colors.primary,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(209, 120, 66, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    contentContainer: {
        flex: 1,
    },
    title: {
        color: Colors.text,
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    unreadTitle: {
        color: '#000', // Darker text for white background
        fontWeight: '800',
    },
    message: {
        color: Colors.textSecondary,
        fontSize: 14,
        marginBottom: 4,
    },



    time: {
        color: Colors.textSecondary,
        fontSize: 12,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.primary,
        marginLeft: 10,
    },
    unreadTitle: {
        color: '#000',
        fontWeight: '800',
    },
    unreadMessage: {
        color: '#333',
        fontWeight: '600',
    },

});

export default NotificationsScreen;
