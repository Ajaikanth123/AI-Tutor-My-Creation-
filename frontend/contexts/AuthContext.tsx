'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  UserCredential,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { ref, set, get, update } from 'firebase/database';
import { auth, googleProvider, database } from '@/lib/firebase';
import { setAnalyticsUserId, setAnalyticsUserProperties, trackUserSignUp, trackUserSignIn } from '@/lib/analytics';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<UserCredential>;
  signUp: (email: string, password: string, displayName?: string) => Promise<UserCredential>;
  signInWithGoogle: () => Promise<UserCredential>;
  updateUserProfile: (displayName?: string, photoURL?: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      try {
        if (user) {
          // Save user data to Realtime Database
          await saveUserToDatabase(user);

          // Set cookie for Server Components to access uid
          document.cookie = `uid=${user.uid}; path=/; max-age=31536000; SameSite=Strict`;

          // Set analytics user tracking
          setAnalyticsUserId(user.uid);
          setAnalyticsUserProperties({
            user_id: user.uid,
            email: user.email,
            display_name: user.displayName,
            email_verified: user.emailVerified,
            creation_time: user.metadata.creationTime,
            last_sign_in_time: user.metadata.lastSignInTime,
          });
        } else {
          // Clear cookie
          document.cookie = `uid=; path=/; max-age=0; SameSite=Strict`;
        }
        setUser(user);
      } catch (error) {
        console.error("Error in auth state change:", error);
        setUser(user); // Still set the user even if database save fails
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  const saveUserToDatabase = async (user: User) => {
    const userRef = ref(database, `users/${user.uid}`);
    const snapshot = await get(userRef);

    if (!snapshot.exists()) {
      // Create new user record
      await set(userRef, {
        uid: user.uid,
        email: user.email || "",
        displayName: user.displayName || user.email?.split('@')[0] || "User",
        photoURL: user.photoURL || "",
        createdAt: new Date().toISOString(),
        hearts: 0, // Start with 0 hearts (quest-based system)
        points: 0,
        activeCourse: null,
        userProgress: []
      });
    } else {
      // Update existing user with latest info
      const existingData = snapshot.val();
      await set(userRef, {
        ...existingData,
        displayName: user.displayName || existingData.displayName || user.email?.split('@')[0] || "User",
        photoURL: user.photoURL || existingData.photoURL || "",
        email: user.email || existingData.email || "",
        // Keep existing progress data
        hearts: existingData.hearts || 0,
        points: existingData.points || 0,
      });
    }
  };

  const signIn = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      trackUserSignIn('email_password');
      return userCredential;
    } catch (error: any) {
      console.error("Sign-In Error:", error);

      if (error.code === 'auth/user-not-found') {
        throw new Error('No account found with this email address. Please sign up first.');
      } else if (error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
        throw new Error('Incorrect email or password. Please check your credentials and try again.');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address format.');
      } else if (error.code === 'auth/too-many-requests') {
        throw new Error('Too many failed attempts. Please try again later.');
      } else if (error.code === 'auth/user-disabled') {
        throw new Error('This account has been disabled. Please contact support.');
      } else {
        throw new Error('Sign-in failed. Please check your credentials and try again.');
      }
    }
  };

  const signUp = async (email: string, password: string, displayName?: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const { user } = userCredential;

      if (displayName) {
        await updateProfile(user, { displayName });
      }

      trackUserSignUp('email_password');
      return userCredential;
    } catch (error: any) {
      console.error("Sign-Up Error:", error);

      if (error.code === 'auth/email-already-in-use') {
        throw new Error('An account with this email already exists. Please sign in instead.');
      } else if (error.code === 'auth/weak-password') {
        throw new Error('Password should be at least 6 characters long.');
      } else if (error.code === 'auth/invalid-email') {
        throw new Error('Invalid email address format.');
      } else {
        throw new Error('Account creation failed. Please try again.');
      }
    }
  };

  const signInWithGoogle = async () => {
    try {
      const userCredential = await signInWithPopup(auth, googleProvider);
      trackUserSignIn('google');
      return userCredential;
    } catch (error: any) {
      console.error("Google Sign-In Error:", error);

      // Provide user-friendly error messages
      if (error.code === 'auth/operation-not-allowed') {
        throw new Error('Google Sign-In is not enabled. Please contact support or use email/password sign-in.');
      } else if (error.code === 'auth/popup-closed-by-user') {
        throw new Error('Sign-in was cancelled. Please try again.');
      } else if (error.code === 'auth/popup-blocked') {
        throw new Error('Pop-up was blocked by your browser. Please allow pop-ups and try again.');
      } else {
        throw new Error(error.message || 'An error occurred during Google Sign-In. Please try again.');
      }
    }
  };

  const updateUserProfile = async (displayName?: string, photoURL?: string) => {
    if (!user) throw new Error('No user logged in');

    try {
      // Update Firebase Auth Profile
      await updateProfile(user, { displayName, photoURL });

      // Update Realtime Database
      const userRef = ref(database, `users/${user.uid}`);
      const userProgressRef = ref(database, `userProgress/${user.uid}`);

      const updates: any = {};
      if (displayName) {
        updates.displayName = displayName;
        updates.userName = displayName; // For userProgress
      }
      if (photoURL) {
        updates.photoURL = photoURL;
        updates.userImageSrc = photoURL; // For userProgress
      }

      // Multi-path update would be better but let's do simple updates for now
      if (displayName || photoURL) {
        const dbUpdates: any = {};
        if (displayName) dbUpdates.displayName = displayName;
        if (photoURL) dbUpdates.photoURL = photoURL;
        await update(userRef, dbUpdates);

        const progressUpdates: any = {};
        if (displayName) progressUpdates.userName = displayName;
        if (photoURL) progressUpdates.userImageSrc = photoURL;
        await update(userProgressRef, progressUpdates);
      }

      // Refresh user state
      setUser({ ...user, displayName: displayName || user.displayName, photoURL: photoURL || user.photoURL } as User);
    } catch (error) {
      console.error("Update Profile Error:", error);
      throw error;
    }
  };

  const logout = async () => {
    await signOut(auth);
  };

  const value = {
    user,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    updateUserProfile,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};