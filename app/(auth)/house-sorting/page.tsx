'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { database } from '@/lib/firebase';
import { ref, get } from 'firebase/database';

export default function HouseSortingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);
  const [showIframe, setShowIframe] = useState(false);

  useEffect(() => {
    const checkHouseAssignment = async () => {
      // Wait for auth to load
      if (loading) return;

      // Redirect to sign-in if not authenticated
      if (!user) {
        router.push('/sign-in');
        return;
      }

      try {
        // Check if user already has a house
        const houseRef = ref(database, `users/${user.uid}/house`);
        const snapshot = await get(houseRef);

        if (snapshot.exists()) {
          // User already has a house, redirect to house reveal page
          const houseName = snapshot.val();
          console.log('User already has house:', houseName);
          // Use window.location for hard redirect
          window.location.href = `/house-reveal?house=${houseName.toLowerCase()}`;
          return;
        } else {
          // User needs house sorting - show the iframe
          console.log('User needs house sorting');
          setIsChecking(false);
          setShowIframe(true);
        }
      } catch (error) {
        console.error('Error checking house:', error);
        // On error, show the sorting page anyway
        setIsChecking(false);
        setShowIframe(true);
      }
    };

    checkHouseAssignment();

    // Cleanup function to prevent memory leaks
    return () => {
      setIsChecking(false);
      setShowIframe(false);
    };
  }, [user, loading, router]);

  // Show loading spinner while checking
  if (loading || isChecking) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#050510]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#d6b26e] mx-auto mb-4"></div>
          <p className="text-[#d6b26e] text-xl font-['Cinzel']">Preparing your sorting ceremony...</p>
        </div>
      </div>
    );
  }

  // Show the house sorting iframe
  if (showIframe) {
    // Pass the user's Firebase Auth UID to the iframe so house is saved to correct user
    const iframeSrc = `/house-sorting.html?userId=${encodeURIComponent(user?.uid || '')}`;

    return (
      <div className="fixed inset-0 w-full h-full">
        <iframe
          src={iframeSrc}
          className="w-full h-full border-0"
          title="House Sorting Ceremony"
          style={{ display: 'block' }}
        />
      </div>
    );
  }

  // Fallback (shouldn't reach here)
  return null;
}
