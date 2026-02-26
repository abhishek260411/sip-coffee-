import { Ionicons } from '@expo/vector-icons';
import React, { useRef } from 'react';
import {
    Animated,
    KeyboardAvoidingView,
    Modal,
    PanResponder,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface BottomSheetProps {
    visible: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
    scrollable?: boolean;
}

export const BottomSheet = ({ visible, onClose, title, children, scrollable = true }: BottomSheetProps) => {
    const insets = useSafeAreaInsets();
    const panY = useRef(new Animated.Value(0)).current;

    const resetPositionAnim = useRef(Animated.timing(panY, {
        toValue: 0,
        duration: 300,
        useNativeDriver: false,
    }));

    const closeAnim = useRef(Animated.timing(panY, {
        toValue: 800,
        duration: 300,
        useNativeDriver: false,
    }));

    const onCloseRef = useRef(onClose);
    React.useEffect(() => {
        onCloseRef.current = onClose;
    }, [onClose]);

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            onPanResponderMove: (e, gs) => {
                panY.setValue(Math.max(0, gs.dy));
            },
            onPanResponderRelease: (e, gs) => {
                if (gs.dy > 100 || gs.vy > 1.5) {
                    closeAnim.current.start(() => onCloseRef.current());
                } else {
                    resetPositionAnim.current.start();
                }
            },
        })
    ).current;

    React.useEffect(() => {
        if (visible) {
            panY.setValue(0);
        }
    }, [visible, panY]);

    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <KeyboardAvoidingView
                            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                            style={styles.container}
                        >
                            <Animated.View style={[styles.sheet, { transform: [{ translateY: panY }], paddingBottom: insets.bottom + 24 }]}>
                                <View {...panResponder.panHandlers} style={{ width: '100%', alignItems: 'center', paddingVertical: 20 }}>
                                    <View style={styles.dragIndicator} />
                                </View>
                                <View style={styles.header}>
                                    <Text style={styles.title}>{title}</Text>
                                    <TouchableOpacity
                                        onPress={onClose}
                                        style={styles.closeButton}
                                        accessibilityRole="button"
                                        accessibilityLabel="Close"
                                    >
                                        <Ionicons name="close" size={24} color="#8E8E93" />
                                    </TouchableOpacity>
                                </View>
                                {scrollable ? (
                                    <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
                                        {children}
                                    </ScrollView>
                                ) : (
                                    children
                                )}
                            </Animated.View>
                        </KeyboardAvoidingView>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
};

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'flex-end',
    },
    container: {
        width: '100%',
    },
    sheet: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingHorizontal: 24,
        maxHeight: '90%',
    },
    dragIndicator: {
        width: 40,
        height: 4,
        backgroundColor: '#E5E5EA',
        borderRadius: 2,
        alignSelf: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1C1C1E',
    },
    closeButton: {
        padding: 4,
    }
});
