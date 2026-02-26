import { BlurView } from 'expo-blur';
import React from 'react';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';

const SpecialBanner = () => {
    return (
        <View style={styles.container} accessible={true} accessibilityLabel="Promotional banner: Buy one get one free" accessibilityRole="image">
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80' }}
                style={styles.backgroundImage}
                imageStyle={styles.imageStyle}
                accessible={true}
                accessibilityLabel="Promotional banner: Buy one get one free"
                accessibilityRole="image"
            >
                <BlurView intensity={20} tint="dark" style={styles.blurContainer}>
                    <View style={styles.badge} accessibilityLabel="Promo badge" accessibilityHint="Indicates this is a promotional offer">
                        <Text style={styles.badgeText}>Promo</Text>
                    </View>
                    <Text style={styles.title}>Buy one get{'\n'}one FREE</Text>
                </BlurView>
            </ImageBackground>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 140, // Reduced height to fit more content
        borderRadius: 24,
        overflow: 'hidden',
        marginBottom: 24,
        backgroundColor: '#F2F2F7',
    },
    backgroundImage: {
        width: '100%',
        height: '100%',
        justifyContent: 'flex-end',
    },
    imageStyle: {
        resizeMode: 'cover',
    },
    blurContainer: {
        padding: 20,
        backgroundColor: 'rgba(0,0,0,0.3)', // Slight tint helper
    },
    badge: {
        backgroundColor: '#FF3B30',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 8,
        alignSelf: 'flex-start',
        marginBottom: 8,
    },
    badgeText: {
        color: 'white',
        fontWeight: '700',
        fontSize: 12,
        letterSpacing: 0.5,
    },
    title: {
        color: 'white',
        fontSize: 24,
        fontWeight: '800',
        lineHeight: 30,
    },
});

export default SpecialBanner;
