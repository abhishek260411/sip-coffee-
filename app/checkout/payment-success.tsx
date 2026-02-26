import { Ionicons } from '@expo/vector-icons';
import * as Print from 'expo-print';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Sharing from 'expo-sharing';
import { doc, getDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    BackHandler,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { db } from '../../configs/firebaseConfig';

const PaymentSuccessScreen = () => {
    const router = useRouter();
    const { orderId, amount, pickupTime } = useLocalSearchParams<{ orderId: string, amount: string, pickupTime: string }>();
    const [isGeneratingPromo, setIsGeneratingPromo] = useState(false);

    useEffect(() => {
        const onBackPress = () => {
            router.replace('/(tabs)/home' as any);
            return true;
        };

        const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);

        return () => subscription.remove();
    }, [router]);

    const generateAndShareInvoice = async () => {
        if (!orderId) {
            Alert.alert('Error', 'Order ID is missing.');
            return;
        }

        try {
            setIsGeneratingPromo(true);
            const orderRef = doc(db, 'orders', orderId);
            const orderSnap = await getDoc(orderRef);

            if (!orderSnap.exists()) {
                Alert.alert('Error', 'Order not found.');
                setIsGeneratingPromo(false);
                return;
            }

            const orderData = orderSnap.data();
            const items = orderData.items || [];

            let itemsHtml = '';
            items.forEach((item: any) => {
                itemsHtml += `
                    <tr class="item">
                        <td>${item.name} (x${item.quantity}) - ${item.size}</td>
                        <td>₹ ${(item.price * item.quantity).toFixed(2)}</td>
                    </tr>
                `;
            });

            const html = `
                <html>
                  <head>
                    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no" />
                    <style>
                      body { font-family: 'Helvetica Neue', 'Helvetica', Arial, sans-serif; color: #333; padding: 20px;}
                      .invoice-box { max-width: 800px; margin: auto; padding: 30px; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0, 0, 0, 0.15); }
                      .invoice-box table { width: 100%; text-align: left; border-collapse: collapse; }
                      .invoice-box table td { padding: 5px; vertical-align: top; }
                      .invoice-box table tr.top table td { padding-bottom: 20px; }
                      .invoice-box table tr.top table td.title { font-size: 45px; line-height: 45px; color: #D17842; font-weight: bold;}
                      .invoice-box table tr.information table td { padding-bottom: 40px; }
                      .invoice-box table tr.heading td { background: #eee; border-bottom: 1px solid #ddd; font-weight: bold; }
                      .invoice-box table tr.item td{ border-bottom: 1px solid #eee; }
                      .invoice-box table tr.total td:nth-child(2) { border-top: 2px solid #eee; font-weight: bold; font-size: 18px;}
                      .text-right { text-align: right; }
                    </style>
                  </head>
                  <body>
                    <div class="invoice-box">
                      <table cellpadding="0" cellspacing="0">
                        <tr class="top">
                          <td colspan="2">
                            <table>
                              <tr>
                                <td class="title">SIP Coffee</td>
                                <td class="text-right">
                                  Invoice #: ${orderId}<br />
                                  Created: ${new Date().toLocaleDateString()}
                                </td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                        <tr class="information">
                          <td colspan="2">
                            <table>
                              <tr>
                                <td>
                                  SIP Coffee Shop<br />
                                  123 Brew St.<br />
                                  Coffee City
                                </td>
                                <td class="text-right">
                                  ${orderData.customerName || 'Customer'}<br />
                                  ${orderData.customerEmail || ''}<br />
                                  ${orderData.customerPhone || ''}
                                </td>
                              </tr>
                            </table>
                          </td>
                        </tr>
                        <tr class="heading">
                          <td>Item</td>
                          <td style="width: 150px;">Price</td>
                        </tr>
                        ${itemsHtml}
                        <tr class="total">
                          <td></td>
                          <td>Total: ₹${parseFloat(orderData.finalAmount || 0).toFixed(2)}</td>
                        </tr>
                      </table>
                    </div>
                  </body>
                </html>
            `;

            const { uri } = await Print.printToFileAsync({ html });

            if (!(await Sharing.isAvailableAsync())) {
                Alert.alert('Success', 'Invoice generated, but sharing is not available on this device.');
                return;
            }

            await Sharing.shareAsync(uri);

        } catch (error) {
            console.error('Invoice generation failed:', error);
            Alert.alert('Error', 'Failed to generate invoice.');
        } finally {
            setIsGeneratingPromo(false);
        }
    };

    // Fallbacks
    const displayId = orderId || '#SIP-' + Math.floor(Math.random() * 100000);
    const displayAmount = amount || '528.00';
    const displayTime = pickupTime || '~15 mins';

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.content}>
                <View style={styles.successCircle}>
                    <Ionicons name="checkmark" size={60} color="#FFFFFF" />
                </View>

                <Text style={styles.title}>Payment Successful!</Text>
                <Text style={styles.subtitle}>Your order has been placed successfully.</Text>

                <View style={styles.orderCard}>
                    <View style={styles.orderRow}>
                        <Text style={styles.orderLabel}>Order ID</Text>
                        <Text style={styles.orderValue}>{displayId}</Text>
                    </View>
                    <View style={styles.cardDivider} />
                    <View style={styles.orderRow}>
                        <Text style={styles.orderLabel}>Amount Paid</Text>
                        <Text style={styles.orderValue}>₹ {displayAmount}</Text>
                    </View>
                    <View style={styles.cardDivider} />
                    <View style={styles.orderRow}>
                        <Text style={styles.orderLabel}>Pickup Time</Text>
                        <Text style={styles.orderValue}>{displayTime}</Text>
                    </View>
                </View>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.invoiceButton}
                    onPress={generateAndShareInvoice}
                    disabled={isGeneratingPromo}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel="Download Invoice"
                >
                    {isGeneratingPromo ? (
                        <ActivityIndicator color="#FFFFFF" />
                    ) : (
                        <Text style={styles.trackButtonText}>Download Invoice</Text>
                    )}
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.trackButton}
                    onPress={() => router.push({ pathname: '/orders/tracking', params: { id: orderId || '' } } as any)}
                    activeOpacity={0.8}
                    accessibilityRole="button"
                    accessibilityLabel="Track your order"
                >
                    <Text style={styles.trackButtonText}>Track Order</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.homeButton}
                    onPress={() => router.replace('/(tabs)/home' as any)}
                    activeOpacity={0.7}
                    accessibilityRole="button"
                    accessibilityLabel="Go back to home screen"
                >
                    <Text style={styles.homeButtonText}>Back to Home</Text>
                </TouchableOpacity>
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
        paddingHorizontal: 24,
    },
    successCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#34C759',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
        shadowColor: '#34C759',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1C1C1E',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: 16,
        color: '#8E8E93',
        marginBottom: 32,
    },
    orderCard: {
        width: '100%',
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        padding: 20,
    },
    orderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },
    orderLabel: {
        fontSize: 15,
        color: '#8E8E93',
    },
    orderValue: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1C1C1E',
    },
    cardDivider: {
        height: StyleSheet.hairlineWidth,
        backgroundColor: '#C6C6C8',
        marginVertical: 12,
    },
    footer: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        gap: 12,
    },
    invoiceButton: {
        backgroundColor: '#D17842',
        borderRadius: 16,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    trackButton: {
        backgroundColor: '#1C1C1E',
        borderRadius: 16,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    trackButtonText: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '600',
    },
    homeButton: {
        backgroundColor: '#F2F2F7',
        borderRadius: 16,
        height: 56,
        justifyContent: 'center',
        alignItems: 'center',
    },
    homeButtonText: {
        color: '#1C1C1E',
        fontSize: 17,
        fontWeight: '600',
    },
});

export default PaymentSuccessScreen;
