import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FirebaseError } from 'firebase/app';
import { signOut } from 'firebase/auth';
import { collection, getDocs, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { Image, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomModal from '../../components/CustomModal';
import { auth, db } from '../../configs/firebaseConfig';
import { useAuth } from '../../context/AuthContext';
import { useProfile } from '../../context/ProfileContext';

const ProfileScreen = () => {
    const router = useRouter();
    const { profile, isLoading } = useProfile();
    const { user, setError } = useAuth();
    const [logoutVisible, setLogoutVisible] = useState(false);
    const [loyaltyPoints, setLoyaltyPoints] = useState(0);

    useEffect(() => {
        const fetchPoints = async () => {
            try {
                const userId = auth.currentUser?.uid || 'guest';
                const q = query(
                    collection(db, 'loyalty_transactions'),
                    where('userId', '==', userId)
                );
                const snapshot = await getDocs(q);
                let total = 0;
                snapshot.forEach(doc => {
                    total += doc.data().points || 0;
                });
                setLoyaltyPoints(total);
            } catch (err) {
                setLoyaltyPoints(0);
            }
        };
        fetchPoints();
    }, []);

    const handleLogout = async () => {
        try {
            await signOut(auth);
            setLogoutVisible(false);
            router.replace('/auth/login' as any);
        } catch (error: any) {
            console.error('Error signing out:', error);
            setError(error instanceof FirebaseError ? error : new FirebaseError('auth/unknown', error?.message || 'Unknown error signing out'));
            setLogoutVisible(false);
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.headerTitle}>Profile</Text>

                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: profile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }}
                            style={styles.avatar}
                        />
                        <TouchableOpacity style={styles.editAvatarButton} onPress={() => router.push('/profile/edit' as any)}>
                            <Ionicons name="camera" size={16} color="white" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.name}>{profile?.name || 'Coffee Lover'}</Text>
                    <Text style={styles.email}>{profile?.email || 'Sign in to see your email'}</Text>
                </View>

                {/* Account Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Account</Text>
                </View>

                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => router.push('/profile/edit' as any)}>
                        <View style={[styles.iconContainer, { backgroundColor: '#007AFF' }]}>
                            <Ionicons name="person" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Edit Profile</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => router.push('/profile/rewards' as any)}>
                        <View style={[styles.iconContainer, { backgroundColor: '#FF9500' }]}>
                            <Ionicons name="star" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Rewards</Text>
                        <View style={styles.badge}>
                            <Text style={styles.badgeText}>{loyaltyPoints} pts</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => router.push('/(tabs)/favorites')}>
                        <View style={[styles.iconContainer, { backgroundColor: '#FF2D55' }]}>
                            <Ionicons name="heart" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Favorites</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => router.push('/support/store-info' as any)}>
                        <View style={[styles.iconContainer, { backgroundColor: '#34C759' }]}>
                            <Ionicons name="location" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Store Info</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>
                </View>

                {/* Preferences Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Preferences</Text>
                </View>

                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => router.push('/profile/settings' as any)}>
                        <View style={[styles.iconContainer, { backgroundColor: '#8E8E93' }]}>
                            <Ionicons name="settings" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Settings</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => router.push('/support/help' as any)}>
                        <View style={[styles.iconContainer, { backgroundColor: '#5856D6' }]}>
                            <Ionicons name="help-circle" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>Help & Support</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>

                    <View style={styles.separator} />

                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => router.push('/support/about' as any)}>
                        <View style={[styles.iconContainer, { backgroundColor: '#007AFF' }]}>
                            <Ionicons name="information-circle" size={18} color="white" />
                        </View>
                        <Text style={styles.menuText}>About</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>
                </View>

                {/* Auth Action */}
                {user ? (
                    <TouchableOpacity style={styles.logoutButton} activeOpacity={0.7} onPress={() => setLogoutVisible(true)}>
                        <Text style={styles.logoutText}>Log Out</Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        style={[styles.logoutButton, { backgroundColor: '#D17842' }]}
                        activeOpacity={0.7}
                        onPress={() => router.push('/auth/login' as any)}
                    >
                        <Text style={[styles.logoutText, { color: '#FFFFFF' }]}>Log In</Text>
                    </TouchableOpacity>
                )}

            </ScrollView>

            <CustomModal
                visible={logoutVisible}
                onClose={() => setLogoutVisible(false)}
                title="Log Out?"
                message="Are you sure you want to sign out of your account?"
                type="info"
                primaryText="Log Out"
                secondaryText="Cancel"
                onSecondaryPress={() => setLogoutVisible(false)}
                onPrimaryPress={handleLogout}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
    },
    scrollContent: {
        paddingBottom: 120,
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
        backgroundColor: '#007AFF',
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
    badge: {
        backgroundColor: 'rgba(209, 120, 66, 0.12)',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
        marginRight: 8,
    },
    badgeText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#D17842',
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#C6C6C8',
        marginLeft: 58,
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
        color: '#FF3B30',
        fontSize: 17,
        fontWeight: '600',
    }
});

export default ProfileScreen;
