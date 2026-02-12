import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import React from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';

interface CustomModalProps {
    visible: boolean;
    onClose: () => void;
    title: string;
    message: string;
    type?: 'success' | 'error' | 'info';
    primaryText?: string;
    secondaryText?: string;
    onSecondaryPress?: () => void;
    onPrimaryPress?: () => void;
}

const CustomModal = ({
    visible,
    onClose,
    title,
    message,
    type = 'success',
    primaryText = 'Okay',
    secondaryText,
    onSecondaryPress,
    onPrimaryPress
}: CustomModalProps) => {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <BlurView intensity={40} tint="light" style={styles.modalContainer}>
                            <View style={[
                                styles.iconContainer,
                                type === 'error' && styles.errorIcon,
                                type === 'info' && styles.infoIcon
                            ]}>
                                <Ionicons
                                    name={type === 'success' ? "checkmark-circle" : type === 'error' ? "alert-circle" : "information-circle"}
                                    size={48}
                                    color={type === 'success' ? "#34C759" : type === 'error' ? "#FF3B30" : "#007AFF"}
                                />
                            </View>

                            <Text style={styles.title}>{title}</Text>
                            <Text style={styles.message}>{message}</Text>

                            <View style={styles.buttonRow}>
                                {secondaryText && (
                                    <TouchableOpacity
                                        style={[styles.button, styles.secondaryButton]}
                                        onPress={onSecondaryPress || onClose}
                                        activeOpacity={0.8}
                                    >
                                        <Text style={styles.secondaryButtonText}>{secondaryText}</Text>
                                    </TouchableOpacity>
                                )}
                                <TouchableOpacity
                                    style={[styles.button, secondaryText ? styles.primaryButtonHalf : styles.fullWidthButton]}
                                    onPress={onPrimaryPress || onClose}
                                    activeOpacity={0.8}
                                >
                                    <Text style={styles.buttonText}>{primaryText}</Text>
                                </TouchableOpacity>
                            </View>
                        </BlurView>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback >
        </Modal >
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modalContainer: {
        width: '100%',
        maxWidth: 320,
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.85)',
        overflow: 'hidden',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 20,
        elevation: 10,
    },
    iconContainer: {
        marginBottom: 16,
        padding: 10,
        backgroundColor: 'rgba(52, 199, 89, 0.1)',
        borderRadius: 50,
    },
    errorIcon: {
        backgroundColor: 'rgba(255, 59, 48, 0.1)',
    },
    infoIcon: {
        backgroundColor: 'rgba(0,122,255,0.1)',
    },

    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1C1C1E',
        textAlign: 'center',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    message: {
        fontSize: 15,
        color: '#8E8E93',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 22,
    },
    buttonRow: {
        flexDirection: 'row',
        gap: 12,
        width: '100%',
    },
    button: {
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    fullWidthButton: {
        width: '100%',
        backgroundColor: '#1C1C1E',
    },
    primaryButtonHalf: {
        flex: 1,
        backgroundColor: '#1C1C1E',
    },
    secondaryButton: {
        flex: 1,
        backgroundColor: '#F2F2F7',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '600',
    },
    secondaryButtonText: {
        color: '#1C1C1E',
        fontSize: 16,
        fontWeight: '600',
    },
});

export default CustomModal;
