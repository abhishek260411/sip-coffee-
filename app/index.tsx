import { BlurView } from 'expo-blur';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ImageBackground, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAuth } from '../context/AuthContext';

const WelcomeScreen = () => {
    const router = useRouter();
    const { user, isLoading } = useAuth();
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        if (!isLoading && user) {
            router.replace('/(tabs)/home');
        }
    }, [user, isLoading]);

    if (isLoading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#D17842" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" />
            <ImageBackground
                source={imageError
                    ? { uri: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?fit=crop&w=1500&q=80' }
                    : { uri: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1500&q=80' }
                }
                style={styles.background}
                resizeMode="cover"
                onError={() => setImageError(true)}
            >
                <View style={styles.contentContainer}>
                    <View style={styles.textWrapper}>
                        <Text style={styles.title}>Fall in Love with{"\n"}Coffee in Style</Text>
                        <Text style={styles.subtitle}>Welcome to our cozy coffee corner, where every cup is a delight for you.</Text>
                    </View>


                    <TouchableOpacity
                        style={styles.buttonWrapper}
                        onPress={() => router.replace('/auth/login')}
                    >
                        <BlurView intensity={20} tint="light" style={styles.buttonBlur}>
                            <Text style={styles.buttonText}>Get Started</Text>
                        </BlurView>
                    </TouchableOpacity>
                </View>
            </ImageBackground >
        </View >
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#000',
    },
    background: {
        flex: 1,
        justifyContent: 'flex-end',
    },
    contentContainer: {
        paddingHorizontal: 24,
        paddingBottom: 60,
    },
    textWrapper: {
        marginBottom: 40,
        alignItems: 'center',
    },
    title: {
        fontSize: 34,
        fontWeight: '700',
        color: '#FFFFFF',
        textAlign: 'center',
        lineHeight: 44,
        letterSpacing: -0.5,
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.7)',
        textAlign: 'center',
        lineHeight: 24,
        paddingHorizontal: 20,
    },
    buttonWrapper: {
        width: '100%',
        borderRadius: 24,
        overflow: 'hidden',
    },
    buttonBlur: {
        paddingVertical: 20,
        alignItems: 'center',
        backgroundColor: '#D17842', // Primary accent color fallback or tint
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
});

export default WelcomeScreen;
