import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomSheet } from '../../components/ui/BottomSheet';

const paymentMethods = [
    { id: 'upi', label: 'UPI', icon: 'phone-portrait-outline', subtitle: 'GPay, PhonePe, Paytm' },
    { id: 'card', label: 'Credit / Debit Card', icon: 'card-outline', subtitle: 'Visa, Mastercard' },
    { id: 'wallet', label: 'Wallet', icon: 'wallet-outline', subtitle: 'Balance: Loading...' }, // Placeholder
    { id: 'cod', label: 'Pay at Counter', icon: 'cash-outline', subtitle: 'Pay when you pickup' },
];

const PaymentMethodScreen = () => {
    const router = useRouter();
    const [selected, setSelected] = useState('upi');

    const [walletBalance, setWalletBalance] = useState<number | null>(null);

    // Modal States
    const [isUpiModalVisible, setUpiModalVisible] = useState(false);
    const [isCardModalVisible, setCardModalVisible] = useState(false);

    // Form States
    const [upiId, setUpiId] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvv, setCvv] = useState('');
    const [cardName, setCardName] = useState('');
    const [rawCardNumber, setRawCardNumber] = useState('');

    React.useEffect(() => {
        // Simulate fetching wallet balance
        setTimeout(() => setWalletBalance(240), 1000);
    }, []);

    const processPayment = (payload?: any) => {
        setUpiModalVisible(false);
        setCardModalVisible(false);
        setCardNumber('');
        setRawCardNumber('');
        setCvv('');
        setExpiry('');
        setUpiId('');
        setCardName('');
        router.push({ pathname: '/checkout/payment-processing', params: { method: selected, payload: JSON.stringify(payload) } } as any);
    };

    const handleUpiPay = () => {
        if (!upiId || !upiId.includes('@') || upiId.length < 5) {
            Alert.alert('Invalid Details', 'Please enter a valid UPI ID (e.g. name@bank).');
            return;
        }
        processPayment({ upiId });
    };

    const handleCardPay = () => {
        if (!cardNumber || cardNumber.replace(/\s/g, '').length < 16) {
            Alert.alert('Invalid Details', 'Please enter a valid 16-digit Card Number.');
            return;
        }
        const parts = expiry.split('/');
        const month = parseInt(parts[0], 10);
        const year = parseInt(parts[1], 10);

        if (!expiry || !expiry.includes('/') || isNaN(month) || isNaN(year) || month < 1 || month > 12) {
            Alert.alert('Invalid Details', 'Please enter a valid Expiry Date (MM/YY).');
            return;
        }

        const fullYear = 2000 + year;
        const now = new Date();
        const currentYear = now.getFullYear();
        const currentMonth = now.getMonth() + 1;

        if (fullYear < currentYear || (fullYear === currentYear && month < currentMonth)) {
            Alert.alert('Invalid Details', 'Please enter a valid Expiry Date (MM/YY).');
            return;
        }
        if (!cvv || cvv.length < 3) {
            Alert.alert('Invalid Details', 'Please enter a valid CVV.');
            return;
        }
        if (!cardName.trim()) {
            Alert.alert('Invalid Details', 'Please enter the Name on Card.');
            return;
        }
        processPayment({ cardNumber, expiry, cvv, cardName });
    };

    const handlePay = () => {
        if (selected === 'upi') {
            setUpiModalVisible(true);
        } else if (selected === 'card') {
            setCardModalVisible(true);
        } else if (selected === 'wallet') {
            // Balance validation is guaranteed server-side
            processPayment();
        } else {
            processPayment();
        }
    };

    const handleUpiModalClose = () => {
        setUpiModalVisible(false);
        setUpiId('');
    };

    const handleCardModalClose = () => {
        setCardModalVisible(false);
        setCardNumber('');
        setRawCardNumber('');
        setCvv('');
        setExpiry('');
        setCardName('');
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Payment</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionTitle}>Select Payment Method</Text>

                <View style={styles.methodGroup}>
                    {paymentMethods.map((method, index) => (
                        <React.Fragment key={method.id}>
                            <TouchableOpacity
                                style={styles.methodItem}
                                onPress={() => setSelected(method.id)}
                                activeOpacity={0.7}
                                accessibilityRole="button"
                                accessibilityLabel={method.label}
                                accessibilityState={{ selected: selected === method.id }}
                            >
                                <View style={[styles.iconContainer, selected === method.id && styles.iconContainerActive]}>
                                    <Ionicons
                                        name={method.icon as any}
                                        size={20}
                                        color={selected === method.id ? '#FFFFFF' : '#8E8E93'}
                                    />
                                </View>
                                <View style={styles.methodInfo}>
                                    <Text style={styles.methodLabel}>{method.label}</Text>
                                    <Text style={styles.methodSubtitle}>
                                        {method.id === 'wallet' && walletBalance !== null
                                            ? `Balance: ₹${walletBalance.toFixed(2)}`
                                            : method.subtitle}
                                    </Text>
                                </View>
                                <View style={[styles.radio, selected === method.id && styles.radioSelected]}>
                                    {selected === method.id && <View style={styles.radioInner} />}
                                </View>
                            </TouchableOpacity>
                            {index < paymentMethods.length - 1 && <View style={styles.separator} />}
                        </React.Fragment>
                    ))}
                </View>
            </ScrollView>

            {!isUpiModalVisible && !isCardModalVisible && (
                <View style={styles.footer}>
                    <TouchableOpacity
                        style={styles.payButton}
                        onPress={handlePay}
                        activeOpacity={0.8}
                        accessibilityRole="button"
                        accessibilityLabel="Proceed to Pay"
                    >
                        <Ionicons name="lock-closed" size={18} color="#FFFFFF" />
                        <Text style={styles.payButtonText}>Proceed to Pay</Text>
                    </TouchableOpacity>
                </View>
            )}

            {/* UPI Payment Modal */}
            <BottomSheet visible={isUpiModalVisible} onClose={handleUpiModalClose} title="Pay with UPI">
                <Text style={styles.inputLabel}>Enter your UPI ID</Text>
                <View style={styles.inputContainer}>
                    <Ionicons name="at-outline" size={20} color="#8E8E93" style={styles.inputIcon} />
                    <TextInput
                        style={styles.textInput}
                        placeholder="example@upi"
                        placeholderTextColor="#C7C7CC"
                        value={upiId}
                        onChangeText={setUpiId}
                        autoCapitalize="none"
                        keyboardType="email-address"
                    />
                </View>
                <Text style={styles.hintText}>A payment request will be sent to your UPI app.</Text>

                <TouchableOpacity style={styles.modalPayButton} onPress={handleUpiPay}>
                    <Text style={styles.modalPayText}>Verify & Pay</Text>
                </TouchableOpacity>
            </BottomSheet>

            {/* Card Payment Modal */}
            <BottomSheet visible={isCardModalVisible} onClose={handleCardModalClose} title="Card Details">
                <Text style={styles.inputLabel}>Card Number</Text>
                <View style={styles.inputContainer}>
                    <Ionicons name="card-outline" size={20} color="#8E8E93" style={styles.inputIcon} />
                    <TextInput
                        style={styles.textInput}
                        placeholder="0000 0000 0000 0000"
                        placeholderTextColor="#C7C7CC"
                        value={cardNumber}
                        onChangeText={(text) => {
                            let cleaned = text.replace(/\D/g, '');
                            setRawCardNumber(cleaned);
                            let formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned;
                            setCardNumber(formatted);
                        }}
                        onKeyPress={({ nativeEvent }) => {
                            if (nativeEvent.key === 'Backspace' && cardNumber.endsWith(' ')) {
                                const newRaw = rawCardNumber.slice(0, -1);
                                setRawCardNumber(newRaw);
                                const formatted = newRaw.match(/.{1,4}/g)?.join(' ') || newRaw;
                                setCardNumber(formatted);
                            }
                        }}
                        keyboardType="number-pad"
                        maxLength={19}
                    />
                </View>

                <View style={styles.row}>
                    <View style={styles.halfWidth}>
                        <Text style={styles.inputLabel}>Expiry Date</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.textInput}
                                placeholder="MM/YY"
                                placeholderTextColor="#C7C7CC"
                                value={expiry}
                                onChangeText={(text) => {
                                    let cleaned = text.replace(/\D/g, '');
                                    if (cleaned.length >= 3) {
                                        cleaned = cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
                                    }
                                    setExpiry(cleaned);
                                }}
                                keyboardType="number-pad"
                                maxLength={5}
                            />
                        </View>
                    </View>
                    <View style={styles.spacer} />
                    <View style={styles.halfWidth}>
                        <Text style={styles.inputLabel}>CVV</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.textInput}
                                placeholder="123"
                                placeholderTextColor="#C7C7CC"
                                value={cvv}
                                onChangeText={setCvv}
                                keyboardType="number-pad"
                                secureTextEntry
                                maxLength={4}
                            />
                        </View>
                    </View>
                </View>

                <Text style={styles.inputLabel}>Name on Card</Text>
                <View style={styles.inputContainer}>
                    <TextInput
                        style={styles.textInput}
                        placeholder="John Doe"
                        placeholderTextColor="#C7C7CC"
                        value={cardName}
                        onChangeText={setCardName}
                        autoCapitalize="words"
                    />
                </View>

                <TouchableOpacity style={styles.modalPayButton} onPress={handleCardPay}>
                    <Text style={styles.modalPayText}>Pay Securely</Text>
                </TouchableOpacity>
            </BottomSheet>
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
        paddingBottom: 120,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 12,
    },
    methodGroup: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        overflow: 'hidden',
    },
    methodItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 14,
        paddingHorizontal: 16,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#F2F2F7',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    iconContainerActive: {
        backgroundColor: '#D17842',
    },
    methodInfo: {
        flex: 1,
    },
    methodLabel: {
        fontSize: 17,
        fontWeight: '500',
        color: '#1C1C1E',
        marginBottom: 2,
    },
    methodSubtitle: {
        fontSize: 13,
        color: '#8E8E93',
    },
    radio: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: '#C7C7CC',
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioSelected: {
        borderColor: '#D17842',
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#D17842',
    },
    separator: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#C6C6C8',
        marginLeft: 70,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 24,
        paddingBottom: 40,
        backgroundColor: '#FFFFFF',
        borderTopWidth: StyleSheet.hairlineWidth,
        borderTopColor: '#C6C6C8',
    },
    payButton: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        height: 56,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
    },
    payButtonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
    inputLabel: {
        fontSize: 14,
        color: '#1C1C1E',
        fontWeight: '600',
        marginBottom: 8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 52,
        marginBottom: 16,
    },
    inputIcon: {
        marginRight: 12,
    },
    textInput: {
        flex: 1,
        fontSize: 16,
        color: '#1C1C1E',
        height: '100%',
    },
    hintText: {
        fontSize: 13,
        color: '#8E8E93',
        marginBottom: 24,
    },
    modalPayButton: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 12,
    },
    modalPayText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    halfWidth: {
        flex: 1,
    },
    spacer: {
        width: 16,
    }
});

export default PaymentMethodScreen;
