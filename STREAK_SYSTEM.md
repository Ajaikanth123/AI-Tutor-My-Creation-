# 🔥 Streak System Documentation

## Overview
A complete streak tracking system that monitors daily learning activity, maintains streak counts, and visualizes progress with a LeetCode-style heatmap.

---

## 🎯 How It Works

### **Automatic Tracking**
Streaks are **automatically updated** when users complete lessons. No manual action required!

```
User completes lesson → Streak updates → Firebase syncs → UI refreshes
```

### **Streak Rules**
1. **Maintain Streak**: Complete at least 1 lesson per day
2. **Streak Continues**: If you did an activity yesterday, streak increments
3. **Streak Breaks**: Missing a day resets current streak to 0
4. **Longest Streak**: Your all-time best streak is always saved

---

## 📊 Data Structure

### **Firebase Schema**
```typescript
userProgress/{userId}: {
  currentStreak: number,        // Current consecutive days
  longestStreak: number,        // All-time best
  lastActivityDate: string,     // YYYY-MM-DD (UTC)
  streakHistory: {              // For heatmap
    "2026-02-01": true,
    "2026-02-02": true,
    // ...
  }
}
```

### **Synced Paths**
Data is synced to both paths for consistency:
- `/userProgress/{userId}/`
- `/users/{userId}/`

---

## 🔧 Backend Services

### **StreakService** (`backend/services/streak-service.ts`)

#### **Methods:**

1. **`updateStreak(userId)`**
   - Called automatically after lesson completion
   - Checks if already updated today
   - Increments or resets streak based on last activity
   - Updates longest streak if new record
   - Adds today to streak history

2. **`checkStreakStatus(userId)`**
   - Called on app load
   - Detects broken streaks
   - Resets current streak to 0 if broken

3. **`getStreakStats(userId)`**
   - Returns complete streak statistics
   - Used for analytics and displays

---

## 🎮 Integration Points

### **1. Lesson Completion** (Automatic)
```typescript
// backend/actions/lesson-completion.ts
const streakResult = await StreakService.updateStreak(userId);

// Also updates daily streak quest
if (streakResult.currentStreak > 0) {
  await QuestService.updateQuestProgress(userId, "DAILY", "STREAK", 1);
}
```

### **2. App Load** (Background Check)
```typescript
// Call in your main layout or app component
import { checkStreakStatus } from "@/actions/streak-actions";

useEffect(() => {
  if (user) {
    checkStreakStatus(user.uid);
  }
}, [user]);
```

### **3. Analytics Display**
```typescript
import { StreakHeatmap } from "@/components/streak-heatmap";

<StreakHeatmap
  streakHistory={userProgress.streakHistory || {}}
  currentStreak={userProgress.currentStreak || 0}
  longestStreak={userProgress.longestStreak || 0}
/>
```

---

## 🎨 UI Components

### **StreakHeatmap** (`frontend/components/streak-heatmap.tsx`)

**Features:**
- ✅ 12-week activity grid
- ✅ Color-coded squares (green = active, gray = inactive)
- ✅ Current & longest streak badges
- ✅ Hover tooltips with dates
- ✅ Month labels
- ✅ Responsive design

**Props:**
```typescript
{
  streakHistory: Record<string, boolean>,  // date -> hasActivity
  currentStreak: number,
  longestStreak: number
}
```

---

## 🔄 Automatic Updates

### **When Streaks Update:**
1. User completes a lesson
2. `lessonCompletion` action runs
3. `StreakService.updateStreak()` is called
4. Firebase is updated
5. Paths are revalidated:
   - `/analytics`
   - `/learn`
   - `/quests`
6. UI automatically refreshes with new data

### **Quest Integration:**
Completing a lesson also:
- Updates daily "Maintain Your Streak" quest
- Updates daily/weekly lesson completion quests
- Updates daily/weekly XP quests

---

## 📅 Date Handling

### **UTC Timezone**
All dates use UTC to ensure consistency across timezones:

```typescript
getTodayDate(): string {
  const now = new Date();
  return now.toISOString().split('T')[0]; // "2026-02-01"
}
```

### **Why UTC?**
- Prevents timezone confusion
- Ensures fair streak counting globally
- Consistent date boundaries

---

## 🐛 Error Handling

### **Graceful Failures**
Streak updates never block lesson completion:

```typescript
try {
  await StreakService.updateStreak(userId);
} catch (error) {
  console.error("Failed to update streak:", error);
  // Lesson completion continues successfully
}
```

### **Logging**
Detailed console logs for debugging:
```
[StreakService] Updating streak for user abc123
[StreakService] Streak continues! 5 days
[StreakService] New record! 5 days
[StreakService] Streak updated successfully!
```

---

## 📈 Analytics Integration

### **Streak Stats Display**
```typescript
const stats = await getStreakStats(userId);

console.log(stats);
// {
//   currentStreak: 5,
//   longestStreak: 10,
//   totalActiveDays: 42,
//   lastActivityDate: "2026-02-01",
//   streakHistory: { ... }
// }
```

### **Heatmap Visualization**
- Shows 12 weeks (84 days) of activity
- Green intensity indicates activity
- Empty squares = no activity
- Tooltips show exact dates

---

## 🎯 Quest Rewards

### **Daily Quest: "Maintain Your Streak"**
- **Requirement:** Keep streak alive (1 day)
- **Reward:** +25 XP
- **Auto-updates:** When lesson is completed

### **Weekly Quest: "7-Day Streak"**
- **Requirement:** 7 consecutive days
- **Reward:** +200 XP
- **Auto-updates:** When streak reaches 7

---

## 🚀 Testing the System

### **Test Scenario 1: First Activity**
1. Complete a lesson
2. Check analytics page
3. Should see: Current Streak = 1, Longest Streak = 1
4. Heatmap shows green square for today

### **Test Scenario 2: Continuing Streak**
1. Complete lesson today
2. Complete lesson tomorrow
3. Should see: Current Streak = 2, Longest Streak = 2
4. Heatmap shows 2 consecutive green squares

### **Test Scenario 3: Breaking Streak**
1. Have a 5-day streak
2. Skip 2 days
3. Complete a lesson
4. Should see: Current Streak = 1, Longest Streak = 5
5. Heatmap shows gap in activity

---

## 🔍 Debugging

### **Check Firebase Data**
1. Open Firebase Console → Realtime Database
2. Navigate to `userProgress/{userId}`
3. Verify:
   - `currentStreak` is a number
   - `longestStreak` is a number
   - `lastActivityDate` is YYYY-MM-DD format
   - `streakHistory` is an object with date keys

### **Check Console Logs**
Look for `[StreakService]` logs:
```
[StreakService] Updating streak for user abc123
[StreakService] Current progress: { ... }
[StreakService] Streak continues! 3 days
```

### **Common Issues**

**Issue:** Streak not updating
- **Solution:** Check if lesson completion is successful
- **Check:** Console logs for errors

**Issue:** Heatmap empty
- **Solution:** Complete at least one lesson
- **Check:** `streakHistory` in Firebase

**Issue:** Streak reset unexpectedly
- **Solution:** Check `lastActivityDate` - may have missed a day
- **Check:** Timezone settings (should be UTC)

---

## 💡 Best Practices

1. **Don't manually edit Firebase streak data** - Let the service handle it
2. **Complete at least 1 lesson daily** to maintain streak
3. **Check analytics page** to monitor progress
4. **Use the heatmap** to visualize consistency

---

## 📝 Summary

✅ **Automatic tracking** - No manual updates needed
✅ **Firebase synced** - Data persists across sessions  
✅ **Quest integrated** - Earn XP for maintaining streaks
✅ **Visual feedback** - LeetCode-style heatmap
✅ **Error resilient** - Never blocks lesson completion
✅ **UTC dates** - Consistent across timezones

**The streak system is now fully functional and integrated!** 🎉
