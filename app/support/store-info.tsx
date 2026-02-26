import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    Linking,
    Platform,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const StoreInfoScreen = () => {
    const router = useRouter();

    const storeDetails = [
        { label: 'Address', value: '123 Main Street, Downtown\nMumbai, MH 400001', icon: 'location' },
        { label: 'Phone', value: '+91 22 1234 5678', icon: 'call' },
        { label: 'Email', value: 'hello@sipcoffee.com', icon: 'mail' },
    ];

    const handlePress = (item: typeof storeDetails[0]) => {
        let url = '';
        if (item.label === 'Phone') {
            const sanitizedPhone = item.value.replace(/\s+/g, '');
            url = `tel:${sanitizedPhone}`;
        } else if (item.label === 'Email') {
            url = `mailto:${item.value}`;
        } else if (item.label === 'Address') {
            const query = encodeURIComponent(item.value);
            url = Platform.select({
                ios: `maps:0,0?q=${query}`,
                android: `geo:0,0?q=${query}`,
            }) || `https://www.google.com/maps/search/?api=1&query=${query}`;
        }

        if (url) {
            Linking.canOpenURL(url)
                .then(supported => {
                    if (supported) {
                        Linking.openURL(url);
                    } else {
                        Alert.alert('Error', 'This action is not supported on your device.');
                    }
                })
                .catch(() => Alert.alert('Error', 'An error occurred while trying to open the link.'));
        }
    };

    const timings = [
        { day: 'Mon – Fri', hours: '7:00 AM – 10:00 PM' },
        { day: 'Saturday', hours: '8:00 AM – 11:00 PM' },
        { day: 'Sunday', hours: '9:00 AM – 9:00 PM' },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Store Info</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Map placeholder */}
                <View style={styles.mapPlaceholder}>
                    <Ionicons name="map" size={48} color="#C7C7CC" />
                    <Text style={styles.mapText}>Map View</Text>
                </View>

                <Text style={styles.sectionTitle}>Contact</Text>
                <View style={styles.card}>
                    {storeDetails.map((item, index) => (
                        <React.Fragment key={item.label}>
                            <TouchableOpacity
                                style={styles.detailRow}
                                onPress={() => handlePress(item)}
                                disabled={item.label === 'Address'}
                                accessibilityRole="button"
                                accessibilityLabel={`${item.label}: ${item.value}`}
                            >
                                <View style={styles.detailIcon}>
                                    <Ionicons name={item.icon as any} size={18} color="#D17842" />
                                </View>
                                <View style={styles.detailInfo}>
                                    <Text style={styles.detailLabel}>{item.label}</Text>
                                    <Text style={styles.detailValue}>{item.value}</Text>
                                </View>
                            </TouchableOpacity>
                            {index < storeDetails.length - 1 && <View style={styles.divider} />}
                        </React.Fragment>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>Hours</Text>
                <View style={styles.card}>
                    {timings.map((item, index) => (
                        <React.Fragment key={item.day}>
                            <View style={styles.timingRow}>
                                <Text style={styles.timingDay}>{item.day}</Text>
                                <Text style={styles.timingHours}>{item.hours}</Text>
                            </View>
                            {index < timings.length - 1 && <View style={styles.divider} />}
                        </React.Fragment>
                    ))}
                </View>

                <TouchableOpacity
                    style={styles.directionsButton}
                    activeOpacity={0.8}
                    onPress={() => handlePress(storeDetails[0])}
                    accessibilityRole="button"
                    accessibilityLabel="Get Directions to the store"
                >
                    <Ionicons name="navigate" size={18} color="#FFFFFF" />
                    <Text style={styles.directionsText}>Get Directions</Text>
                </TouchableOpacity>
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
    mapPlaceholder: {
        height: 180,
        backgroundColor: '#E5E5EA',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    mapText: {
        fontSize: 14,
        color: '#8E8E93',
        marginTop: 8,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 8,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 4,
        marginBottom: 24,
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 14,
        gap: 14,
    },
    detailIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: 'rgba(209, 120, 66, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    detailInfo: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 12,
        color: '#8E8E93',
        marginBottom: 2,
    },
    detailValue: {
        fontSize: 16,
        color: '#1C1C1E',
        fontWeight: '500',
    },
    divider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#E5E5EA',
        marginHorizontal: 14,
    },
    timingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 14,
    },
    timingDay: {
        fontSize: 16,
        color: '#1C1C1E',
        fontWeight: '500',
    },
    timingHours: {
        fontSize: 16,
        color: '#8E8E93',
    },
    directionsButton: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        height: 56,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    directionsText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
});

export default StoreInfoScreen;
