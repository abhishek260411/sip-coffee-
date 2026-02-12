import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ProfileScreen = () => {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.headerTitle}>Profile</Text>

                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
                            style={styles.avatar}
                        />
                        <TouchableOpacity style={styles.editAvatarButton} onPress={() => console.log('Edit Avatar')}>
                            <Ionicons name="camera" size={16} color="white" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.name}>John Anderson</Text>
                    <Text style={styles.email}>jhon.anderson@example.com</Text>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Account</Text>
                </View>

                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => console.log('Edit Profile')}>
                        <View style={[styles.iconContainer, { backgroundColor: '#007AFF' }]}>
                            <Ionicons name="person" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Edit Profile</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => console.log('Address')}>
                        <View style={[styles.iconContainer, { backgroundColor: '#34C759' }]}>
                            <Ionicons name="location" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Address</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => console.log('Payment Method')}>
                        <View style={[styles.iconContainer, { backgroundColor: '#FF9500' }]}>
                            <Ionicons name="card" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Payment Method</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Preferences</Text>
                </View>

                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => console.log('Settings')}>
                        <View style={[styles.iconContainer, { backgroundColor: '#8E8E93' }]}>
                            <Ionicons name="settings" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Settings</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => console.log('Help')}>
                        <View style={[styles.iconContainer, { backgroundColor: '#5856D6' }]}>
                            <Ionicons name="help-circle" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Help & Support</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.logoutButton} activeOpacity={0.7} onPress={() => console.log('Logout')}>
                    <Text style={styles.logoutText}>Log Out</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7', // iOS Grouped Background Color
    },
    scrollContent: {
        paddingBottom: 120, // Space for tab bar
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
    profileHeader: {
        alignItems: 'center',
        marginBottom: 30,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#FFFFFF',
    },
    editAvatarButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#007AFF', // iOS Blue
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#F2F2F7',
    },
    name: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 4,
    },
    email: {
        fontSize: 15,
        color: '#8E8E93',
    },
    sectionHeader: {
        paddingHorizontal: 24,
        marginBottom: 8,
        marginTop: 16,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    menuGroup: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        marginHorizontal: 24,
        overflow: 'hidden',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 16,
        height: 56,
    },
    iconContainer: {
        width: 30,
        height: 30,
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    menuText: {
        flex: 1,
        fontSize: 17,
        color: '#1C1C1E',
        fontWeight: '400',
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#C6C6C8',
        marginLeft: 58, // Align with text start
    },
    logoutButton: {
        marginHorizontal: 24,
        marginTop: 30,
        backgroundColor: '#FFFFFF',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    logoutText: {
        color: '#FF3B30', // iOS Red
        fontSize: 17,
        fontWeight: '600',
    }
});

export default ProfileScreen;
