# Google Analytics Setup Guide

## Overview

This guide will help you enable Google Analytics in your Firebase project and configure it for the Duolingo clone application.

## Step 1: Enable Google Analytics in Firebase Console

### 1.1 Access Firebase Console
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `ai-tutor-3dc0c`

### 1.2 Enable Google Analytics
1. In the left sidebar, click on **Analytics**
2. If Analytics is not enabled, you'll see an "Enable Google Analytics" button
3. Click **Enable Google Analytics**
4. Choose an existing Google Analytics account or create a new one
5. Select your Google Analytics property or create a new one
6. Click **Enable Analytics**

### 1.3 Get Your Measurement ID
1. After enabling Analytics, go to **Project Settings** (gear icon)
2. Scroll down to the **Your apps** section
3. Find your web app configuration
4. Copy the **Measurement ID** (starts with `G-`)

## Step 2: Update Environment Variables

### 2.1 Add Measurement ID to .env
Replace the placeholder in your `.env` file:

```env
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=G-YOUR_ACTUAL_MEASUREMENT_ID
```

Replace `G-XXXXXXXXXX` with your actual Measurement ID from Step 1.3.

## Step 3: Verify Analytics Integration

### 3.1 Check Browser Console
1. Start your development server: `npm run dev`
2. Open your browser's Developer Tools (F12)
3. Go to the Console tab
4. Look for analytics-related logs when navigating the app

### 3.2 Test Analytics Events
1. Sign up or sign in to the application
2. Complete a lesson or challenge
3. Check the browser console for analytics event logs
4. Events should show: `Analytics: event_name {parameters}`

## Step 4: View Analytics Data

### 4.1 Real-time Reports
1. Go to [Google Analytics](https://analytics.google.com/)
2. Select your property
3. Go to **Reports** > **Realtime**
4. Use your app and see real-time data

### 4.2 Custom Events
1. In Google Analytics, go to **Reports** > **Engagement** > **Events**
2. Look for custom events like:
   - `lesson_started`
   - `lesson_completed`
   - `quest_completed`
   - `xp_earned`
   - `heart_earned`

## Analytics Events Tracked

### Authentication Events
- `sign_up` - User creates account
- `sign_in` - User signs in

### Learning Events
- `lesson_started` - User begins a lesson
- `lesson_completed` - User completes a lesson
- `challenge_completed` - User completes a challenge
- `challenge_failed` - User fails a challenge

### Progress Events
- `xp_earned` - User earns XP
- `heart_earned` - User earns hearts
- `quest_completed` - User completes a quest milestone

### Engagement Events
- `course_selected` - User selects a course
- `shop_item_purchased` - User buys from shop
- `hearts_refilled` - User refills hearts

## Custom Analytics Implementation

### Tracking Custom Events
```typescript
import { useAnalytics } from '@/hooks/use-analytics';

const { trackLessonCompleted } = useAnalytics();

// Track lesson completion
trackLessonCompleted(
  lessonId, 
  lessonTitle, 
  xpEarned, 
  heartsEarned, 
  completionPercentage
);
```

### User Properties Tracked
- `user_id` - Firebase user ID
- `email` - User email
- `display_name` - User display name
- `email_verified` - Email verification status
- `creation_time` - Account creation time
- `last_sign_in_time` - Last sign-in time

## Troubleshooting

### Analytics Not Working
1. **Check Measurement ID**: Ensure it's correct in `.env`
2. **Browser Support**: Analytics requires modern browsers
3. **Ad Blockers**: May block analytics tracking
4. **Console Errors**: Check for JavaScript errors

### No Data in Reports
1. **Wait Time**: Analytics data can take 24-48 hours to appear
2. **Real-time**: Use real-time reports for immediate data
3. **Filters**: Check if any filters are applied

### Development vs Production
- Analytics works in both development and production
- Use different Measurement IDs for dev/prod if needed
- Set up separate Analytics properties for different environments

## Privacy Considerations

### GDPR Compliance
- Analytics tracking respects user privacy
- Consider adding cookie consent if required
- Users can opt-out through browser settings

### Data Collection
- Only collects anonymous usage data
- No personally identifiable information in events
- User IDs are Firebase-generated, not personal data

## Advanced Configuration

### Custom Dimensions
Add custom dimensions in Google Analytics for:
- Course type
- User level
- Subscription status

### Conversion Goals
Set up goals for:
- Course completion
- Quest milestones
- User retention

### Audience Segments
Create segments for:
- Active learners
- Course completers
- Premium users

## Support

If you encounter issues:
1. Check Firebase Console for errors
2. Verify Analytics is enabled in Firebase
3. Ensure Measurement ID is correct
4. Check browser console for errors
5. Review Google Analytics documentation

## Next Steps

1. Enable Analytics in Firebase Console
2. Update your Measurement ID in `.env`
3. Test the integration
4. Monitor analytics data
5. Set up custom reports and goals

Your Duolingo clone will now track user engagement and learning progress through Google Analytics!