# Google Sign-In Testing Guide

## Quick Test Steps

### 1. Complete Firebase Console Setup First
Follow the steps in `FIREBASE_GOOGLE_SIGNIN_SETUP.md` to enable Google Sign-In in Firebase Console.

### 2. Test Google Sign-In
1. Navigate to the sign-in page: `http://localhost:3000/sign-in`
2. Click the "Continue with Google" button
3. Expected behavior:
   - ✅ Google OAuth popup should open
   - ✅ You should be able to select/sign in with your Google account
   - ✅ After successful authentication, you should be redirected to `/learn`
   - ❌ If you get "operation-not-allowed" error, Google Sign-In is not enabled in Firebase Console

### 3. Test Google Sign-Up
1. Navigate to the sign-up page: `http://localhost:3000/sign-up`
2. Click the "Continue with Google" button
3. Expected behavior should be the same as sign-in

### 4. Verify User Data
After successful Google Sign-In:
1. Check Firebase Realtime Database
2. User data should be automatically created under `users/{uid}`
3. User should appear in the leaderboard with their Google profile information

## Troubleshooting

### Error: "operation-not-allowed"
- **Cause**: Google Sign-In not enabled in Firebase Console
- **Solution**: Follow Firebase Console setup steps

### Error: "popup-blocked"
- **Cause**: Browser is blocking popups
- **Solution**: Allow popups for localhost:3000

### Error: "popup-closed-by-user"
- **Cause**: User closed the Google OAuth popup
- **Solution**: Try again, don't close the popup

### Error: OAuth consent screen issues
- **Cause**: OAuth consent screen not configured
- **Solution**: Configure OAuth consent screen in Google Cloud Console

## Current Status
- ✅ Code is ready and enabled
- ⚠️ Waiting for Firebase Console configuration
- ✅ Error handling is implemented
- ✅ User data integration is ready