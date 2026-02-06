# Firebase Realtime Database Rules Setup

## Error
```
Index not defined, add ".indexOn": "lessonId", for path "/challenges", to the rules
```

## Solution

You need to add indexing rules to your Firebase Realtime Database.

### Step 1: Go to Firebase Console

1. Open https://console.firebase.google.com/
2. Select your project: **ai-tutor-3dc0c**
3. Click on **Realtime Database** in the left sidebar
4. Click on the **Rules** tab

### Step 2: Update Rules

Replace your current rules with these:

```json
{
  "rules": {
    ".read": true,
    ".write": true,
    "lessons": {
      ".indexOn": ["unitId", "order"]
    },
    "challenges": {
      ".indexOn": ["lessonId", "order"]
    },
    "challengeOptions": {
      ".indexOn": ["challengeId"]
    },
    "challengeProgress": {
      ".indexOn": ["userId", "challengeId"]
    },
    "lessonProgress": {
      ".indexOn": ["userId", "lessonId"]
    },
    "units": {
      ".indexOn": ["courseId", "order"]
    },
    "courses": {
      ".indexOn": ["title"]
    },
    "userProgress": {
      ".indexOn": ["userId"]
    },
    "users": {
      ".indexOn": ["uid", "email"]
    }
  }
}
```

### Step 3: Publish Rules

1. Click **Publish** button
2. Wait for confirmation message
3. Rules are now active

### Step 4: Refresh Your App

1. Go back to http://localhost:3000
2. Refresh the page (F5 or Ctrl+R)
3. The error should be gone
4. Units should load successfully

## What These Rules Do

### Indexes
- **lessons.unitId**: Allows querying lessons by unit
- **lessons.order**: Allows sorting lessons by order
- **challenges.lessonId**: Allows querying challenges by lesson
- **challengeOptions.challengeId**: Allows querying options by challenge
- **challengeProgress.userId**: Allows querying progress by user
- **lessonProgress.userId**: Allows querying lesson progress by user

### Security
- **".read": true**: Allows anyone to read data (for development)
- **".write": true**: Allows anyone to write data (for development)

⚠️ **Note**: These rules are for DEVELOPMENT only. For production, you should add proper authentication checks.

## Production Rules (Optional - For Later)

For production, use these more secure rules:

```json
{
  "rules": {
    ".read": "auth != null",
    ".write": "auth != null",
    "lessons": {
      ".indexOn": ["unitId", "order"],
      ".read": true
    },
    "challenges": {
      ".indexOn": ["lessonId", "order"],
      ".read": true
    },
    "challengeOptions": {
      ".indexOn": ["challengeId"],
      ".read": true
    },
    "challengeProgress": {
      ".indexOn": ["userId", "challengeId"],
      ".read": "auth.uid == $userId",
      ".write": "auth.uid == $userId"
    },
    "lessonProgress": {
      ".indexOn": ["userId", "lessonId"],
      ".read": "auth.uid == $userId",
      ".write": "auth.uid == $userId"
    },
    "userProgress": {
      ".indexOn": ["userId"],
      "$userId": {
        ".read": "auth.uid == $userId",
        ".write": "auth.uid == $userId"
      }
    },
    "users": {
      ".indexOn": ["uid", "email"],
      "$userId": {
        ".read": "auth.uid == $userId",
        ".write": "auth.uid == $userId"
      }
    }
  }
}
```

## Troubleshooting

### Error Still Appears
- Make sure you clicked **Publish** in Firebase Console
- Wait 10-30 seconds for rules to propagate
- Clear browser cache and refresh

### Different Index Error
- Add the requested index to the rules
- Follow the same pattern: `".indexOn": ["fieldName"]`

### Permission Denied
- Check that `.read` and `.write` are set to `true` for development
- Verify you're logged in with Firebase Auth

## Quick Fix Command

If you prefer, you can also set rules via Firebase CLI:

```bash
# Install Firebase CLI (if not installed)
npm install -g firebase-tools

# Login
firebase login

# Initialize (select Realtime Database)
firebase init database

# Edit database.rules.json with the rules above

# Deploy
firebase deploy --only database
```

## After Fixing

Once rules are updated, you should see:
- ✅ No index errors in console
- ✅ Units load successfully
- ✅ Lessons appear on learn page
- ✅ Can click lessons and navigate
- ✅ Notion integration works
