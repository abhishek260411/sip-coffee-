import React from 'react';
import {
    ActivityIndicator,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';

interface LoadingScreenProps {
    message?: string;
}

const LoadingScreen = ({ message = 'Loading...' }: LoadingScreenProps) => {
    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.content}>
                <ActivityIndicator size="large" color="#D17842" style={styles.spinner} />
                <Text style={styles.message}>{message}</Text>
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
    spinner: {
        marginBottom: 16,
        transform: [{ scale: 1.2 }],
    },
    message: {
        fontSize: 16,
        color: '#8E8E93',
        fontWeight: '500',
    },
});

export default LoadingScreen;
