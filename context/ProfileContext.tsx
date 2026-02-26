import { doc, getDoc, setDoc } from 'firebase/firestore';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { db } from '../configs/firebaseConfig';
import { useAuth } from './AuthContext';

export interface UserProfile {
    name: string;
    email: string;
    phone: string;
    avatar: string;
}

interface ProfileContextType {
    profile: UserProfile | null;
    updateProfile: (data: Partial<UserProfile>) => Promise<void>;
    isLoading: boolean;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

const DEFAULT_PROFILE: UserProfile = {
    name: 'Coffee Lover',
    email: '',
    phone: '',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
};

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
    const { user } = useAuth();
    const [profile, setProfile] = useState<UserProfile | null>(DEFAULT_PROFILE);
    const [isLoading, setIsLoading] = useState(false);

    // Sync profile with Firebase Auth user
    useEffect(() => {
        let cancelled = false;

        if (user) {
            const loadProfile = async () => {
                setIsLoading(true);
                try {
                    const userDoc = await getDoc(doc(db, 'users', user.uid));
                    if (cancelled) return;
                    if (userDoc.exists()) {
                        const data = userDoc.data();
                        setProfile({
                            name: data.name || user.displayName || 'Coffee Lover',
                            email: data.email || user.email || '',
                            phone: data.phone || '',
                            avatar: data.avatar || user.photoURL || DEFAULT_PROFILE.avatar,
                        });
                    } else {
                        setProfile({
                            name: user.displayName || 'Coffee Lover',
                            email: user.email || '',
                            phone: '',
                            avatar: user.photoURL || DEFAULT_PROFILE.avatar,
                        });
                    }
                } catch (error) {
                    console.error('Failed to load profile:', error);
                    if (cancelled) return;
                    setProfile({
                        name: user.displayName || 'Coffee Lover',
                        email: user.email || '',
                        phone: '',
                        avatar: user.photoURL || DEFAULT_PROFILE.avatar,
                    });
                } finally {
                    if (!cancelled) setIsLoading(false);
                }
            };
            loadProfile();
        } else {
            setProfile(DEFAULT_PROFILE);
        }

        return () => { cancelled = true; };
    }, [user]);

    const updateProfile = async (data: Partial<UserProfile>) => {
        const previous = profile;
        try {
            const updatedProfile: UserProfile = {
                name: data.name ?? previous?.name ?? DEFAULT_PROFILE.name,
                email: data.email ?? previous?.email ?? DEFAULT_PROFILE.email,
                phone: data.phone ?? previous?.phone ?? DEFAULT_PROFILE.phone,
                avatar: data.avatar ?? previous?.avatar ?? DEFAULT_PROFILE.avatar,
            };
            setProfile(updatedProfile);

            if (user) {
                await setDoc(doc(db, 'users', user.uid), {
                    name: updatedProfile.name,
                    email: updatedProfile.email,
                    phone: updatedProfile.phone,
                    avatar: updatedProfile.avatar,
                    updatedAt: new Date(),
                }, { merge: true });
            }
        } catch (error) {
            console.error('Failed to update profile:', error);
            setProfile(previous);
            throw error;
        }
    };

    return (
        <ProfileContext.Provider value={{ profile, updateProfile, isLoading }}>
            {children}
        </ProfileContext.Provider>
    );
};

export const useProfile = () => {
    const context = useContext(ProfileContext);
    if (context === undefined) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
};
