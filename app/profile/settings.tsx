import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = () => {
    const router = useRouter();
    const [notifications, setNotifications] = useState(true);
    const [orderUpdates, setOrderUpdates] = useState(true);
    const [promotions, setPromos] = useState(false);

    const toggleNotifications = (value: boolean) => {
        setNotifications(value);
        // TODO: Persist with AsyncStorage.setItem('notifications', JSON.stringify(value))
    };

    const toggleOrderUpdates = (value: boolean) => {
        setOrderUpdates(value);
        // TODO: Persist with AsyncStorage.setItem('orderUpdates', JSON.stringify(value))
    };

    const togglePromotions = (value: boolean) => {
        setPromos(value);
        // TODO: Persist with AsyncStorage.setItem('promotions', JSON.stringify(value))
    };

    const handleLanguage = () => {
        Alert.alert('Language', 'Choose your preferred language', [
            { text: 'English', onPress: () => { } },
            { text: 'Hindi', onPress: () => { } },
            { text: 'Cancel', style: 'cancel' }
        ]);
    };

    const handleCurrency = () => {
        Alert.alert('Currency', 'Choose your preferred currency', [
            { text: 'INR (₹)', onPress: () => { } },
            { text: 'USD ($)', onPress: () => { } },
            { text: 'Cancel', style: 'cancel' }
        ]);
    };

    const handleDeleteAccount = () => {
        Alert.alert(
            'Delete Account',
            'Are you sure you want to delete your account? This action cannot be undone.',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: () => Alert.alert('Account Deleted') }
            ]
        );
    };

    const openLink = (url: string) => {
        // Linking.openURL(url);
        Alert.alert('Information', `Opening ${url}...`);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Settings</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>Notifications</Text>
                <View style={styles.menuGroup}>
                    <View style={styles.menuItem}>
                        <Text style={styles.menuText}>Push Notifications</Text>
                        <Switch
                            value={notifications}
                            onValueChange={toggleNotifications}
                            trackColor={{ false: '#E5E5EA', true: '#34C759' }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                    <View style={styles.separator} />
                    <View style={styles.menuItem}>
                        <Text style={styles.menuText}>Order Updates</Text>
                        <Switch
                            value={orderUpdates}
                            onValueChange={toggleOrderUpdates}
                            trackColor={{ false: '#E5E5EA', true: '#34C759' }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                    <View style={styles.separator} />
                    <View style={styles.menuItem}>
                        <Text style={styles.menuText}>Promotions</Text>
                        <Switch
                            value={promotions}
                            onValueChange={togglePromotions}
                            trackColor={{ false: '#E5E5EA', true: '#34C759' }}
                            thumbColor="#FFFFFF"
                        />
                    </View>
                </View>

                <Text style={styles.sectionTitle}>General</Text>
                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={handleLanguage}>
                        <Text style={styles.menuText}>Language</Text>
                        <View style={styles.menuRight}>
                            <Text style={styles.menuValue}>English</Text>
                            <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                        </View>
                    </TouchableOpacity>
                    <View style={styles.separator} />
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={handleCurrency}>
                        <Text style={styles.menuText}>Currency</Text>
                        <View style={styles.menuRight}>
                            <Text style={styles.menuValue}>INR (₹)</Text>
                            <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                        </View>
                    </TouchableOpacity>
                </View>

                <Text style={styles.sectionTitle}>Privacy</Text>
                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => openLink('privacy')}>
                        <Text style={styles.menuText}>Privacy Policy</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>
                    <View style={styles.separator} />
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={() => openLink('terms')}>
                        <Text style={styles.menuText}>Terms of Service</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>
                    <View style={styles.separator} />
                    <TouchableOpacity style={styles.menuItem} activeOpacity={0.7} onPress={handleDeleteAccount}>
                        <Text style={[styles.menuText, { color: '#FF3B30' }]}>Delete Account</Text>
                        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.versionText}>Version 1.0.0</Text>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F2F2F7',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 12,
        backgroundColor: '#FFFFFF',
    },
    backButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 17,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 40,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 8,
        marginTop: 16,
    },
    menuGroup: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        overflow: 'hidden',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 14,
        paddingHorizontal: 16,
        minHeight: 50,
    },
    menuText: {
        fontSize: 17,
        color: '#1C1C1E',
        fontWeight: '400',
    },
    menuRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    menuValue: {
        fontSize: 17,
        color: '#8E8E93',
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#C6C6C8',
        marginLeft: 16,
    },
    versionText: {
        fontSize: 13,
        color: '#8E8E93',
        textAlign: 'center',
        marginTop: 32,
    },
});

export default SettingsScreen;
