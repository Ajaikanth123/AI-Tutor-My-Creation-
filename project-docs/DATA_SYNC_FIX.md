# Data Sync Fix - User Progress & Units

## Root Cause

The application had **TWO separate user data storage locations** in Firebase:

1. **`users/${uid}`** - Used by frontend hook (`useUserProgress`)
   - Stores: `activeCourse` (number), `hearts`, `points`, `displayName`, `photoURL`
   - Created when user signs in

2. **`userProgress/${userId}`** - Expected by backend queries
   - Stores: `activeCourseId` (string), `hearts`, `points`, `userName`, `userImageSrc`
   - Required for fetching units and lessons

**Problem**: Backend couldn't find user data because it was looking in the wrong location.

## Issues Fixed

### Issue 1: getUserProgress Returned Null
**Symptom**: API returned empty array, "Course Content Coming Soon!" displayed

**Cause**: Backend `getUserProgress()` looked at `userProgress/${userId}` but data was at `users/${uid}`

**Fix**: Updated `getUserProgress()` to:
1. Check `userProgress/${userId}` first
2. If not found, check `users/${userId}`
3. Create `userProgress` from `users` data
4. Convert numeric `activeCourse` to string `activeCourseId`

### Issue 2: Firebase Undefined Value Error
**Symptom**: 
```
Error: set failed: value argument contains undefined in property 'activeLessonId'
```

**Cause**: Firebase doesn't allow `undefined` values, but code was setting:
```typescript
activeLessonId: undefined  // ❌ Not allowed
```

**Fix**: Only add optional fields if they have values:
```typescript
if (userData.activeCourse) {
  userProgress.activeCourseId = String(userData.activeCourse);
}
// Don't add activeLessonId if it doesn't exist
```

### Issue 3: Server-Side Auth
**Symptom**: `getUserId()` returned hardcoded `"temp-user-id"` instead of actual user ID

**Cause**: Server-side API routes can't access client-side Firebase auth

**Fix**: Updated API to accept `userId` and `courseId` as query parameters:
```typescript
GET /api/units?userId={uid}&courseId={courseId}
```

## Files Modified

### 1. `lib/firebase-db.ts`
- Updated `getUserProgress()` to check both paths
- Fixed undefined value issue
- Added data migration from `users` to `userProgress`

### 2. `app/api/units/route.ts`
- Changed from using `getUnits()` (which relied on server-side auth)
- Now accepts `userId` and `courseId` as query parameters
- Directly fetches units and lessons with user-specific progress

### 3. `app/(main)/learn/page.tsx`
- Updated fetch call to pass `userId` and `courseId`
- Added better error logging
- Added validation for required parameters

## Data Flow (Fixed)

```
User loads /learn page
    ↓
Frontend has: user.uid, userProgress.activeCourseId
    ↓
Fetch: /api/units?userId={uid}&courseId={courseId}
    ↓
Backend:
  1. Check userProgress/${userId}
  2. If not found, check users/${userId}
  3. Create userProgress from users data
  4. Fetch units for courseId
  5. Fetch lessons with user progress
    ↓
Return units with lessons (Firebase string IDs)
    ↓
Render animated lesson buttons
```

## Expected Behavior

### Success Case
1. User signs in → Data stored at `users/${uid}`
2. User navigates to `/learn`
3. API called with actual `userId` and `courseId`
4. Backend creates `userProgress/${userId}` from `users/${uid}`
5. Units and lessons fetched from Firebase
6. Animated lesson buttons render
7. Clicking lesson navigates to `/lesson/{firebaseStringId}`

### Console Output (Success)
```
Fetching units from Firebase...
User ID: qQNXr5XChUX5hO25WMKMbEkQzgl2
Course ID: 4
Units API response status: 200
Units data received: [{id: "...", lessons: [...]}]
Render state: { unitsCount: 3, hasLessons: true, ... }
```

### Server Logs (Success)
```
🔍 API /units called with userId: qQNXr5XChUX5hO25WMKMbEkQzgl2 courseId: 4
👤 User progress: { userId: "...", activeCourseId: "4", ... }
📦 Units from Firebase: 3
📖 Fetching lessons for unit: ... Unit 1
  ✓ Found 3 lessons
✅ Returning 3 units with lessons
```

## Testing

1. **Clear Firebase userProgress** (optional - for testing migration):
   ```
   Delete: /userProgress/{userId}
   ```

2. **Reload /learn page**

3. **Check console logs**:
   - Should see userId and courseId being passed
   - Should see "Units data received" with array of units
   - Should see "Render state" with hasLessons: true

4. **Check server logs**:
   - Should see "✅ Created userProgress from users data"
   - Should see units and lessons being fetched
   - Should see "✅ Returning X units with lessons"

5. **Verify UI**:
   - Animated lesson buttons should appear
   - No "Course Content Coming Soon!" message
   - Clicking lesson navigates to `/lesson/{firebaseStringId}`

## Notes

- Frontend continues to use `users/${uid}` for real-time updates
- Backend now syncs data to `userProgress/${userId}` on first access
- Numeric course IDs from frontend converted to strings for backend
- Firebase doesn't allow `undefined` values - only add fields with values
- Server-side API routes require explicit userId parameter
