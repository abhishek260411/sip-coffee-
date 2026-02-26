import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useProfile } from '../context/ProfileContext';

const Header = () => {
    const router = useRouter();
    const { profile } = useProfile();
    const [unreadCount, setUnreadCount] = useState(2);


    const onNotificationPress = () => {
        setUnreadCount(0);
        router.push('/notifications');
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity
                style={styles.profileInfo}
                onPress={() => router.push('/profile')}
                activeOpacity={0.7}
            >
                <Image
                    source={profile?.avatar ? { uri: profile.avatar } : require('../assets/images/icon.png')}
                    style={styles.avatar}
                />
                <View style={styles.textContainer}>
                    <Text style={styles.name}>{profile?.name || 'Coffee Lover'}</Text>
                </View>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.notificationButton}
                onPress={onNotificationPress}
                activeOpacity={0.7}
                accessibilityRole="button"
                accessibilityLabel={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'}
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
