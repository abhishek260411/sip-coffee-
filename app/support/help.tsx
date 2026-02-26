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

const faqs = [
    { q: 'How do I track my order?', a: 'Go to My Orders → tap on your active order to see live tracking.' },
    { q: 'Can I cancel an order?', a: 'You can cancel within 1 minute of placing the order from the order tracking screen.' },
    { q: 'How do I apply a coupon?', a: 'During checkout, tap "Apply Coupon" to enter your code or select from available offers.' },
    { q: 'What payment methods are accepted?', a: 'We accept UPI, credit/debit cards, wallets, and pay at counter.' },
];

const HelpScreen = () => {
    const router = useRouter();

    const handleCall = () => {
        const url = 'tel:+919876543210';
        Linking.canOpenURL(url)
            .then(supported => {
                if (supported) {
                    Linking.openURL(url);
                } else {
                    Alert.alert('Error', 'Calling is not supported on this device.');
                }
            })
            .catch(() => Alert.alert('Error', 'An error occurred while trying to call.'));
    };

    const handleEmail = () => {
        const url = 'mailto:support@sipcoffee.com';
        Linking.canOpenURL(url)
            .then(supported => {
                if (supported) {
                    Linking.openURL(url);
                } else {
                    router.push('/support/contact' as any);
                }
            })
            .catch(() => router.push('/support/contact' as any));
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Help & Support</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Quick actions */}
                <View style={styles.actionsRow}>
                    <TouchableOpacity
                        style={styles.actionCard}
                        activeOpacity={0.7}
                        onPress={() => router.push('/support/contact' as any)}
                        accessibilityRole="button"
                        accessibilityLabel="Chat with support"
                    >
                        <View style={[styles.actionIcon, { backgroundColor: 'rgba(0,122,255,0.1)' }]}>
                            <Ionicons name="chatbubble-ellipses" size={22} color="#007AFF" />
                        </View>
                        <Text style={styles.actionTitle}>Chat</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.actionCard}
                        activeOpacity={0.7}
                        onPress={handleCall}
                        accessibilityRole="button"
                        accessibilityLabel="Call support"
                    >
                        <View style={[styles.actionIcon, { backgroundColor: 'rgba(52,199,89,0.1)' }]}>
                            <Ionicons name="call" size={22} color="#34C759" />
                        </View>
                        <Text style={styles.actionTitle}>Call Us</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.actionCard}
                        activeOpacity={0.7}
                        onPress={handleEmail}
                        accessibilityRole="button"
                        accessibilityLabel="Email support"
                    >
                        <View style={[styles.actionIcon, { backgroundColor: 'rgba(209,120,66,0.1)' }]}>
                            <Ionicons name="mail" size={22} color="#D17842" />
                        </View>
                        <Text style={styles.actionTitle}>Email</Text>
                    </TouchableOpacity>
                </View>

                {/* FAQs */}
                <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
                <View style={styles.faqGroup}>
                    {faqs.map((faq, index) => (
                        <React.Fragment key={index}>
                            <View style={styles.faqItem}>
                                <Text style={styles.faqQuestion}>{faq.q}</Text>
                                <Text style={styles.faqAnswer}>{faq.a}</Text>
                            </View>
                            {index < faqs.length - 1 && <View style={styles.divider} />}
                        </React.Fragment>
                    ))}
                </View>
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
    actionsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 24,
    },
    actionCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        gap: 10,
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 8,
    },
    faqGroup: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        overflow: 'hidden',
    },
    faqItem: {
        padding: 16,
    },
    faqQuestion: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1C1C1E',
        marginBottom: 6,
    },
    faqAnswer: {
        fontSize: 14,
        color: '#8E8E93',
        lineHeight: 20,
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E5E5EA',
        marginHorizontal: 16,
    },
});

export default HelpScreen;
