import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    Linking,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const AboutScreen = () => {
    const router = useRouter();

    const openSocial = async (platform: string) => {
        const urls: { [key: string]: string } = {
            instagram: 'https://instagram.com/sipcoffee',
            twitter: 'https://twitter.com/sipcoffee',
            facebook: 'https://facebook.com/sipcoffee',
            website: 'https://sipcoffee.com',
        };

        const url = urls[platform];
        if (!url) {
            Alert.alert('Error', 'Invalid social platform.');
            return;
        }

        try {
            const supported = await Linking.canOpenURL(url);
            if (supported) {
                await Linking.openURL(url);
            } else {
                Alert.alert('Error', `Cannot open ${platform}. Please visit our website.`);
            }
        } catch (error) {
            Alert.alert('Error', 'An unexpected error occurred while opening the social link.');
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity
                    onPress={() => router.back()}
                    style={styles.backButton}
                    accessibilityRole="button"
                    accessibilityLabel="Back"
                >
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>About</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.logoSection}>
                    <View style={styles.logoCircle}>
                        <Ionicons name="cafe" size={40} color="#D17842" />
                    </View>
                    <Text style={styles.appName}>Sip Coffee</Text>
                    <Text style={styles.tagline}>Your daily coffee companion</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Version</Text>
                        <Text style={styles.infoValue}>1.0.0</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.infoRow}>
                        <Text style={styles.infoLabel}>Build</Text>
                        <Text style={styles.infoValue}>2026.02.12</Text>
                    </View>
                </View>

                <Text style={styles.sectionTitle}>About Us</Text>
                <View style={styles.card}>
                    <Text style={styles.aboutText}>
                        Sip Coffee is crafted for coffee lovers who value quality, convenience, and a seamless experience. We partner with the finest roasters to bring you premium coffee — just a tap away.
                    </Text>
                </View>

                <Text style={styles.sectionTitle}>Follow Us</Text>
                <View style={styles.socialRow}>
                    <TouchableOpacity
                        style={styles.socialButton}
                        onPress={() => openSocial('instagram')}
                        accessibilityRole="button"
                        accessibilityLabel="Instagram"
                    >
                        <Ionicons name="logo-instagram" size={24} color="#E4405F" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.socialButton}
                        onPress={() => openSocial('twitter')}
                        accessibilityRole="button"
                        accessibilityLabel="Twitter"
                    >
                        <Ionicons name="logo-twitter" size={24} color="#1DA1F2" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.socialButton}
                        onPress={() => openSocial('facebook')}
                        accessibilityRole="button"
                        accessibilityLabel="Facebook"
                    >
                        <Ionicons name="logo-facebook" size={24} color="#1877F2" />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.socialButton}
                        onPress={() => openSocial('website')}
                        accessibilityRole="button"
                        accessibilityLabel="Website"
                    >
                        <Ionicons name="globe-outline" size={24} color="#1C1C1E" />
                    </TouchableOpacity>
                </View>

                <Text style={styles.copyright}>
                    © 2026 Sip Coffee. All rights reserved.
                </Text>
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
    logoSection: {
        alignItems: 'center',
        marginVertical: 24,
    },
    logoCircle: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: 'rgba(209, 120, 66, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    appName: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 4,
    },
    tagline: {
        fontSize: 15,
        color: '#8E8E93',
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 8,
        marginTop: 8,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 24,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 4,
    },
    infoLabel: {
        fontSize: 17,
        color: '#1C1C1E',
    },
    infoValue: {
        fontSize: 17,
        color: '#8E8E93',
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E5E5EA',
        marginVertical: 12,
    },
    aboutText: {
        fontSize: 15,
        color: '#3A3A3C',
        lineHeight: 24,
    },
    socialRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
        marginBottom: 32,
    },
    socialButton: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    copyright: {
        fontSize: 12,
        color: '#AEAEB2',
        textAlign: 'center',
    },
});

export default AboutScreen;
