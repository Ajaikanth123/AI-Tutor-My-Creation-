# 🎯 New Quest & Economy System

## Overview
A complete gamification system with daily/weekly quests, XP-to-coins conversion, and streak tracking.

---

## 🎮 Quest System

### **Daily Quests** (Reset every 24 hours)
| Quest | Requirement | XP Reward | Icon |
|-------|------------|-----------|------|
| Complete 1 Lesson | 1 lesson | +10 XP | 📚 |
| Complete 3 Lessons | 3 lessons | +30 XP | 🎯 |
| Earn 50 XP | 50 XP today | +15 XP | ⭐ |
| Practice 5 Challenges | 5 challenges | +20 XP | 💪 |
| Maintain Your Streak | Keep streak alive | +25 XP | 🔥 |

### **Weekly Quests** (Reset every Monday)
| Quest | Requirement | XP Reward | Icon |
|-------|------------|-----------|------|
| Complete 10 Lessons | 10 lessons | +100 XP | 📖 |
| Complete 25 Lessons | 25 lessons | +250 XP | 🏆 |
| Earn 500 XP | 500 XP this week | +150 XP | 💎 |
| Earn 1000 XP | 1000 XP this week | +300 XP | 👑 |
| Practice 20 Challenges | 20 challenges | +80 XP | 🎓 |
| 7-Day Streak | 7 consecutive days | +200 XP | 🔥 |

---

## 💰 Economy System

### **Conversion Rates**
```
25 XP → 10 Coins
10 Coins → 1 Heart
```

### **Example Flow**
1. Complete quests to earn XP
2. Convert 25 XP to 10 coins in the Store
3. Buy 1 heart for 10 coins
4. Use hearts to continue learning

---

## 🔥 Streak System

### **How It Works**
- **Maintain Streak**: Complete at least 1 activity per day
- **Streak Breaks**: Missing a day resets your current streak
- **Longest Streak**: Your all-time best streak is saved
- **Heatmap**: LeetCode-style visualization (12 weeks)

### **Streak Benefits**
- Daily quest reward (+25 XP)
- Weekly quest reward (+200 XP for 7-day streak)
- Visual motivation via heatmap

---

## 📁 File Structure

### **Backend**
```
backend/
├── services/
│   └── quest-service.ts       # Quest & shop logic
└── actions/
    └── quest-actions.ts       # Server actions for quests/shop
```

### **Frontend**
```
frontend/
└── components/
    └── streak-heatmap.tsx     # LeetCode-style heatmap
```

### **Shared**
```
shared/
├── constants.ts               # Quest definitions, shop rates
└── types/
    └── index.ts              # UserProgress with quest tracking
```

### **Pages**
```
app/(main)/
├── quests/
│   └── page.tsx              # New quests page (daily/weekly tabs)
└── analytics/
    └── page.tsx              # Add <StreakHeatmap /> here
```

---

## 🚀 Integration Guide

### **1. Update Analytics Page**
Add the streak heatmap to your analytics page:

```tsx
import { StreakHeatmap } from "@/components/streak-heatmap";
import { useUserProgress } from "@/hooks/use-user-progress";

export default function AnalyticsPage() {
  const { userProgress } = useUserProgress();
  
  return (
    <div>
      {/* Your existing analytics */}
      
      <StreakHeatmap
        streakHistory={userProgress?.streakHistory || {}}
        currentStreak={userProgress?.currentStreak || 0}
        longestStreak={userProgress?.longestStreak || 0}
      />
    </div>
  );
}
```

### **2. Update Lesson Completion**
Track quest progress when lessons are completed:

```tsx
import { updateQuestProgress } from "@/actions/quest-actions";

// After lesson completion
await updateQuestProgress(userId, "DAILY", "LESSON", 1);
await updateQuestProgress(userId, "WEEKLY", "LESSON", 1);
```

### **3. Update Store Page**
Add XP → Coins and Coins → Hearts conversion:

```tsx
import { convertXPToCoins, buyHeartsWithCoins } from "@/actions/quest-actions";

// Convert 25 XP to 10 coins
await convertXPToCoins(userId, 25);

// Buy 1 heart for 10 coins
await buyHeartsWithCoins(userId, 1);
```

---

## 🎨 UI Features

### **Quests Page**
- ✅ Daily/Weekly tabs
- ✅ Progress bars for each quest
- ✅ Claim buttons (disabled until complete)
- ✅ XP reward badges
- ✅ Glow effects for completed quests
- ✅ Info card explaining the system

### **Streak Heatmap**
- ✅ 12-week activity visualization
- ✅ Current & longest streak stats
- ✅ Color-coded intensity (like GitHub)
- ✅ Tooltips on hover
- ✅ Month labels
- ✅ Responsive design

---

## 📊 Database Schema Updates

### **UserProgress Fields Added**
```typescript
{
  // Quest tracking
  dailyQuestProgress: { questId: number },
  weeklyQuestProgress: { questId: number },
  claimedDailyQuests: string[],
  claimedWeeklyQuests: string[],
  lastDailyReset: string,
  lastWeeklyReset: string,
  
  // Streak tracking
  currentStreak: number,
  longestStreak: number,
  lastActivityDate: string,
  streakHistory: { date: boolean },
  
  // Daily/weekly stats
  dailyXP: number,
  dailyLessons: number,
  weeklyXP: number,
  weeklyLessons: number,
}
```

---

## 🔄 Auto-Reset Logic

### **Daily Quests**
- Reset at midnight (UTC)
- Clears progress and claimed quests
- Resets daily XP/lesson counters

### **Weekly Quests**
- Reset every Monday at midnight (UTC)
- Clears progress and claimed quests
- Resets weekly XP/lesson counters

---

## 🎯 Next Steps

1. **Visit `/quests`** to see the new quest system
2. **Complete lessons** to earn quest progress
3. **Claim rewards** when quests are complete
4. **Convert XP to coins** in the Store
5. **Buy hearts** with your coins
6. **View your streak** in Analytics

---

## 💡 Tips

- Complete daily quests every day for consistent XP
- Weekly quests give bigger rewards but take longer
- Maintain your streak for bonus XP
- Convert XP to coins strategically (save for hearts)
- Check the heatmap to visualize your consistency

---

**Enjoy the new gamification system!** 🚀✨
