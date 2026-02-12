import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const Header = () => {
    const router = useRouter();
    const [unreadCount, setUnreadCount] = useState(2);

    const onNotificationPress = () => {
        setUnreadCount(0);
        router.push('/notifications');
    };

    return (
        <View style={styles.container}>
            <View style={styles.profileInfo}>
                <Image
                    source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
                    style={styles.avatar}
                />
                <View style={styles.textContainer}>
                    <Text style={styles.greeting}>Good Morning</Text>
                    <Text style={styles.name}>John Anderson</Text>
                </View>
            </View>

            <TouchableOpacity
                style={styles.notificationButton}
                onPress={onNotificationPress}
                activeOpacity={0.7}
            >
                <Ionicons
                    name="notifications-outline"
                    size={24}
                    color="#1C1C1E"
                />
                {unreadCount > 0 && <View style={styles.badge} />}
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24, // Matched with Home
        paddingVertical: 12,
        marginBottom: 10,
    },
    profileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: 22,
        borderWidth: 2,
        borderColor: '#F2F2F7',
    },
    textContainer: {
        justifyContent: 'center',
    },
    greeting: {
        color: '#8E8E93',
        fontSize: 13,
        fontWeight: '500',
    },
    name: {
        color: '#1C1C1E',
        fontSize: 16,
        fontWeight: '700',
    },
    notificationButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        borderRadius: 22,
    },
    badge: {
        position: 'absolute',
        top: 10,
        right: 12,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#FF3B30', // iOS System Red
        borderWidth: 1.5,
        borderColor: '#F2F2F7',
    },
});

export default Header;
