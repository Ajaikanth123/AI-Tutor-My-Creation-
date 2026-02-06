'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function HouseRevealPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showIframe, setShowIframe] = useState(false);

  useEffect(() => {
    // Wait for auth to load
    if (loading) return;

    // Redirect to sign-in if not authenticated
    if (!user) {
      router.push('/sign-in');
      return;
    }

    // Get house from URL params or localStorage
    const houseFromUrl = searchParams.get('house');
    const houseFromStorage = localStorage.getItem('userHouse');

    if (houseFromUrl || houseFromStorage) {
      setShowIframe(true);
    } else {
      // No house found, redirect to sorting
      router.push('/house-sorting');
    }
  }, [user, loading, router, searchParams]);

  // Show loading spinner while checking
  if (loading || !showIframe) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#050510]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#d6b26e] mx-auto mb-4"></div>
          <p className="text-[#d6b26e] text-xl font-['Cinzel']">Revealing your house...</p>
        </div>
      </div>
    );
  }

  // Build the iframe URL with house parameter and userId
  const house = searchParams.get('house') || localStorage.getItem('userHouse') || 'crimson';
  const iframeUrl = `/house-reveal.html?house=${house}&userId=${encodeURIComponent(user?.uid || '')}`;

  return (
    <div className="fixed inset-0 w-full h-full">
      <iframe
        src={iframeUrl}
        className="w-full h-full border-0"
        title="House Reveal"
        style={{ display: 'block' }}
      />
    </div>
  );
}
