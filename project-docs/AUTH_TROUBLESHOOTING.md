# Authentication Troubleshooting Guide

## Common Sign-In Issues & Solutions

### 1. "Firebase: Error (auth/invalid-credential)"
**Cause**: Email/password combination is incorrect or user doesn't exist
**Solutions**:
- ✅ Check email spelling and password
- ✅ Use "Forgot password?" link to reset password
- ✅ Create new account if you don't have one

### 2. "No account found with this email address"
**Cause**: User trying to sign in with email that hasn't been registered
**Solutions**:
- ✅ Click "Sign up" to create a new account
- ✅ Check if you used a different email address
- ✅ Try Google Sign-In if you registered with Google

### 3. Password Issues
**Cause**: Incorrect password or forgotten password
**Solutions**:
- ✅ Use "Forgot password?" to reset via email
- ✅ Check caps lock and typing
- ✅ Try signing in with Google if available

## Improved Error Handling

### User-Friendly Messages
- **Invalid credentials**: "Incorrect email or password. Please check your credentials and try again."
- **User not found**: "No account found with this email address. Please sign up first."
- **Too many attempts**: "Too many failed attempts. Please try again later."

### New Features Added
1. **Password Reset**: Click "Forgot password?" to receive reset email
2. **Account Creation Link**: Direct link to sign up when account not found
3. **Input Validation**: Checks for empty email/password fields
4. **Better Error Display**: Clear, actionable error messages

## Testing Steps

### For Existing Users
1. Enter correct email and password
2. Click "Sign in"
3. Should redirect to courses page

### For New Users
1. Click "Sign up" link
2. Create account with email/password
3. Should redirect to courses page

### For Forgotten Password
1. Enter email address
2. Click "Forgot password?"
3. Check email for reset link
4. Follow instructions to reset password

## Debug Information
- All authentication errors are logged to console
- User-friendly messages shown to users
- Automatic redirects to appropriate pages
- Clear loading states during authentication

## Firebase Configuration
- Email/Password authentication: ✅ Enabled
- Google Sign-In: ⚠️ Requires Firebase Console setup
- Password reset: ✅ Enabled
- User creation: ✅ Enabled

## Common Test Accounts
For testing purposes, you can create accounts with:
- Email: test@example.com
- Password: test123456
- Or use your own email for real testing