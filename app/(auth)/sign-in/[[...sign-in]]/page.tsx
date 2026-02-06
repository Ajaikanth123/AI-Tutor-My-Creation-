'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import Link from 'next/link';

const SignInPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [resetEmailSent, setResetEmailSent] = useState(false);

  const { signIn, signInWithGoogle, signUp, user, loading: authLoading } = useAuth();
  const router = useRouter();

  // Don't auto-redirect - let the sign-in handlers control the flow
  // This prevents conflicts with house-checking logic

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password.');
      setLoading(false);
      return;
    }

    try {
      // Try to sign in with existing account
      const userCredential = await signIn(email.trim().toLowerCase(), password);
      
      // Check if user has a house assigned
      if (userCredential?.user) {
        const { getDatabase, ref, get } = await import('firebase/database');
        const db = getDatabase();
        const houseRef = ref(db, `users/${userCredential.user.uid}/house`);
        const houseSnapshot = await get(houseRef);
        
        if (houseSnapshot.exists()) {
          // User has a house, go to courses
          router.push('/courses');
        } else {
          // New user, redirect to house sorting
          router.push('/house-sorting');
        }
      } else {
        router.push('/courses');
      }
    } catch (signInError: any) {
      console.error('Sign-in error:', signInError);
      setError(signInError.message || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email.trim()) {
      setError('Please enter your email address first.');
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim().toLowerCase());
      setResetEmailSent(true);
      setError('');
    } catch (error: any) {
      setError('Failed to send reset email. Please try again.');
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');

    try {
      const userCredential = await signInWithGoogle();
      
      // Check if user has a house assigned
      if (userCredential?.user) {
        const { getDatabase, ref, get } = await import('firebase/database');
        const db = getDatabase();
        const houseRef = ref(db, `users/${userCredential.user.uid}/house`);
        const houseSnapshot = await get(houseRef);
        
        if (houseSnapshot.exists()) {
          // User has a house, go to courses
          router.push('/courses');
        } else {
          // New user, redirect to house sorting
          router.push('/house-sorting');
        }
      } else {
        router.push('/courses');
      }
    } catch (error: any) {
      setError('Google Sign-In failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-80px)] w-full overflow-hidden">
      {/* Left Side - Welcome Panel */}
      <div className="hidden lg:flex w-1/2 flex-col items-center justify-center bg-[#1e40af] p-12 text-white relative animate-in fade-in slide-in-from-left duration-700">
        <div className="z-10 text-center space-y-8">
          <div className="flex justify-center animate-in zoom-in-50 duration-1000 delay-300 fill-mode-both">
            <div className="relative h-48 w-48 animate-float transition-transform duration-500 hover:scale-110">
              <img
                src="/robot.svg"
                alt="Mascot"
                className="h-full w-full object-contain drop-shadow-2xl"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-6xl font-black tracking-tighter animate-in fade-in slide-in-from-bottom-8 duration-700 delay-500 fill-mode-both">WELCOME!</h1>
            <p className="text-xl font-medium opacity-90 max-w-sm mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-600 fill-mode-both">
              Enter your details and start journey with us at SRI SHANMUGHA
            </p>
          </div>

          <div className="pt-8 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-700 fill-mode-both">
            <Link href="/sign-up">
              <Button
                variant="whiteOutline"
                size="xl"
                className="rounded-full px-12 py-6 text-lg font-bold transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:-translate-y-1"
              >
                SIGN UP
              </Button>
            </Link>
          </div>
        </div>

        {/* Subtle Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-10">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl animate-pulse" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-white blur-3xl animate-pulse" />
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex w-full lg:w-1/2 flex-col items-center justify-center bg-white p-8 sm:p-12 lg:p-20 animate-in fade-in slide-in-from-right duration-700">
        <div className="w-full max-w-md space-y-8">
          <div className="space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 fill-mode-both">
            <h2 className="text-4xl font-extrabold text-[#111827] tracking-tight">Login please</h2>
            <div className="h-1 w-12 bg-[#1e40af] rounded-full animate-in slide-in-from-left duration-1000 delay-500 fill-mode-both" />
          </div>

          <form className="mt-8 space-y-6" onSubmit={handleEmailSignIn}>
            {error && (
              <div className="rounded-lg bg-red-50 border border-red-200 p-4 animate-in fade-in zoom-in-95 duration-300">
                <p className="text-sm font-medium text-red-800">{error}</p>
                <div className="mt-2 text-xs text-red-700">
                  Don't have an account?{' '}
                  <Link href="/sign-up" className="underline font-bold hover:text-red-900">
                    Create one here
                  </Link>
                </div>
              </div>
            )}

            {resetEmailSent && (
              <div className="rounded-lg bg-green-50 border border-green-200 p-4 animate-in fade-in zoom-in-95 duration-300">
                <p className="text-sm font-medium text-green-800">
                  Password reset email sent! Check your inbox.
                </p>
              </div>
            )}

            <div className="space-y-5">
              <div className="space-y-1.5 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">
                <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">
                  USER ID OR EMAIL
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400 group-focus-within:text-[#1e40af] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3.5 pl-10 pr-4 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#1e40af] focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="space-y-1.5 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400 fill-mode-both">
                <label htmlFor="password" className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-1">
                  PASSWORD
                </label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400 group-focus-within:text-[#1e40af] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </div>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="block w-full rounded-xl border border-gray-200 bg-gray-50/50 py-3.5 pl-10 pr-4 text-gray-900 placeholder-gray-400 focus:bg-white focus:border-[#1e40af] focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                    placeholder="Enter your password"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500 fill-mode-both">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-[#1e40af] focus:ring-[#1e40af] cursor-pointer"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm font-medium text-gray-600 cursor-pointer select-none">
                  Remember me
                </label>
              </div>

              <button
                type="button"
                onClick={handlePasswordReset}
                className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors"
                disabled={loading}
              >
                Forgot Password?
              </button>
            </div>

            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-600 fill-mode-both">
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-14 bg-[#1e40af] hover:bg-blue-800 text-white font-bold text-lg rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1" />
                    </svg>
                    LOG IN
                  </>
                )}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-100" />
                </div>
                <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
                  <span className="bg-white px-4 text-gray-400">OR CONTINUE WITH</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full h-14 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-xl font-bold shadow-sm flex items-center justify-center gap-3 transition-all active:scale-[0.98] hover:shadow-md"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path
                    fill="#EA4335"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#4285F4"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                CONTINUE WITH GOOGLE
              </Button>
            </div>

            <div className="text-center lg:hidden">
              <p className="text-sm font-medium text-gray-600">
                Don't have an account?{' '}
                <Link href="/sign-up" className="font-bold text-[#1e40af] hover:underline">
                  Sign up
                </Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;