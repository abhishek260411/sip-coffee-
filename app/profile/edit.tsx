import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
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
import { useProfile } from '../../context/ProfileContext';

const EditProfileScreen = () => {
    const router = useRouter();
    const { profile, updateProfile } = useProfile();

    const [name, setName] = useState(profile?.name || 'Coffee Lover');
    const [email, setEmail] = useState(profile?.email || '');
    const [phone, setPhone] = useState(profile?.phone || '');
    const [avatarUri, setAvatarUri] = useState<string | null>(null);
    const [avatarBase64, setAvatarBase64] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [isPhotoModalVisible, setPhotoModalVisible] = useState(false);

    React.useEffect(() => {
        if (profile) {
            setName(profile.name);
            setEmail(profile.email);
            setPhone(profile.phone);
        }
    }, [profile]);



    const handlePickImage = () => {
        setPhotoModalVisible(true);
    };

    const launchImagePicker = async (source: 'camera' | 'gallery') => {
        try {
            let result: ImagePicker.ImagePickerResult;

            if (source === 'camera') {
                const { status } = await ImagePicker.requestCameraPermissionsAsync();
                if (status !== 'granted') {
                    Alert.alert('Permission Denied', 'Camera access is required to take a photo.');
                    return;
                }
                result = await ImagePicker.launchCameraAsync({
                    mediaTypes: ['images'],
                    allowsEditing: true,
                    aspect: [1, 1],
                    quality: 0.4,
                    base64: true,
                });
            } else {
                const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
                if (status !== 'granted') {
                    Alert.alert('Permission Denied', 'Photo library access is required to pick a photo.');
                    return;
                }
                result = await ImagePicker.launchImageLibraryAsync({
                    mediaTypes: ['images'],
                    allowsEditing: true,
                    aspect: [1, 1],
                    quality: 0.4,
                    base64: true,
                });
            }

            if (!result.canceled && result.assets.length > 0) {
                setAvatarUri(result.assets[0].uri);
                setAvatarBase64(result.assets[0].base64 || null);
            }
        } catch (error) {
            console.error('Image picker error:', error);
            Alert.alert('Error', 'Failed to open image picker.');
        }
    };

    const handleSave = async () => {
        if (!name.trim() || !email.trim() || !phone.trim()) {
            Alert.alert('Missing Fields', 'Please fill in all fields.');
            return;
        }

        setIsUploading(true);
        try {
            let avatarUrl = profile?.avatar;

            // Use base64 data URI from image picker
            if (avatarBase64) {
                avatarUrl = `data:image/jpeg;base64,${avatarBase64}`;
            }

            await updateProfile({
                name: name.trim(),
                email: email.trim(),
                phone: phone.trim(),
                avatar: avatarUrl,
            });

            Alert.alert('Success', 'Profile updated successfully!', [
                { text: 'OK', onPress: () => router.back() },
            ]);
        } catch (error) {
            console.error('Save profile error:', error);
            Alert.alert('Error', 'Failed to save profile. Please try again.');
        } finally {
            setIsUploading(false);
        }
    };

    const displayAvatar =
        avatarUri ||
        profile?.avatar ||
        'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80';

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton} disabled={isUploading}>
                    <Ionicons name="arrow-back" size={24} color="#1C1C1E" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Edit Profile</Text>
                <TouchableOpacity onPress={handleSave} disabled={isUploading}>
                    {isUploading ? (
                        <ActivityIndicator size="small" color="#D17842" />
                    ) : (
                        <Text style={styles.saveText}>Save</Text>
                    )}
                </TouchableOpacity>
            </View>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                    keyboardShouldPersistTaps="handled"
                >
                    <View style={styles.avatarSection}>
                        <View style={styles.avatarContainer}>
                            <Image
                                source={{ uri: displayAvatar }}
                                style={styles.avatar}
                            />
                            <TouchableOpacity
                                style={styles.editAvatarButton}
                                onPress={handlePickImage}
                                disabled={isUploading}
                            >
                                <Ionicons name="camera" size={16} color="#FFFFFF" />
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity onPress={handlePickImage} disabled={isUploading}>
                            <Text style={styles.changePhotoText}>Change Photo</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Full Name</Text>
                            <View style={styles.inputContainer}>
                                <TextInput
                                    style={styles.input}
                                    value={name}
                                    onChangeText={setName}
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Email</Text>
                            <View style={styles.inputContainer}>
                                <TextInput
                                    style={styles.input}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                            </View>
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Phone</Text>
                            <View style={styles.inputContainer}>
                                <TextInput
                                    style={styles.input}
                                    value={phone}
                                    onChangeText={setPhone}
                                    keyboardType="phone-pad"
                                />
                            </View>
                        </View>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            <BottomSheet visible={isPhotoModalVisible} onClose={() => setPhotoModalVisible(false)} title="Change Photo">
                <Text style={styles.sheetSubtitle}>Choose how you want to update your profile picture.</Text>

                <TouchableOpacity
                    style={styles.sheetButton}
                    onPress={() => {
                        setPhotoModalVisible(false);
                        launchImagePicker('camera');
                    }}
                >
                    <Ionicons name="camera-outline" size={20} color="#1C1C1E" />
                    <Text style={styles.sheetButtonText}>Take Photo</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.sheetButton}
                    onPress={() => {
                        setPhotoModalVisible(false);
                        launchImagePicker('gallery');
                    }}
                >
                    <Ionicons name="image-outline" size={20} color="#1C1C1E" />
                    <Text style={styles.sheetButtonText}>Choose from Gallery</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.sheetButton, styles.sheetCancelButton]}
                    onPress={() => setPhotoModalVisible(false)}
                >
                    <Ionicons name="close-outline" size={20} color="#FF3B30" />
                    <Text style={[styles.sheetButtonText, { color: '#FF3B30' }]}>Cancel</Text>
                </TouchableOpacity>
            </BottomSheet>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 12,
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
    saveText: {
        fontSize: 17,
        fontWeight: '600',
        color: '#D17842',
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 40,
    },
    avatarSection: {
        alignItems: 'center',
        marginVertical: 24,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 12,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#F2F2F7',
    },
    editAvatarButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#D17842',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#FFFFFF',
    },
    changePhotoText: {
        fontSize: 15,
        color: '#D17842',
        fontWeight: '500',
    },
    form: {
        gap: 20,
    },
    inputGroup: {
        gap: 8,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#8E8E93',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    inputContainer: {
        backgroundColor: '#F2F2F7',
        borderRadius: 12,
        paddingHorizontal: 14,
        height: 50,
        justifyContent: 'center',
    },
    input: {
        fontSize: 17,
        color: '#1C1C1E',
        fontWeight: '400',
    },
    sheetSubtitle: {
        fontSize: 15,
        color: '#8E8E93',
        marginBottom: 20,
    },
    sheetButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 16,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: '#E5E5EA',
        gap: 12,
    },
    sheetButtonText: {
        fontSize: 16,
        fontWeight: '500',
        color: '#1C1C1E',
    },
    sheetCancelButton: {
        borderBottomWidth: 0,
        marginTop: 4,
    },
});

export default EditProfileScreen;

