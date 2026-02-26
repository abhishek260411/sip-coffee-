import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

const MaintenanceScreen = () => {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.content}>
                <View style={styles.iconCircle}>
                    <Ionicons name="construct-outline" size={60} color="#FF9500" />
                </View>

                <Text style={styles.title}>Under Maintenance</Text>
                <Text style={styles.subtitle}>
                    We're sprucing things up to serve you better. Please check back shortly.
                </Text>

                <View style={styles.estimateCard}>
                    <Ionicons name="time-outline" size={18} color="#8E8E93" />
                    <Text style={styles.estimateText}>Expected back soon</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255, 149, 0, 0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        color: '#8E8E93',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 24,
    },
    estimateCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 8,
    },
    estimateText: {
        fontSize: 15,
        color: '#8E8E93',
        fontWeight: '500',
    },
});

export default MaintenanceScreen;
