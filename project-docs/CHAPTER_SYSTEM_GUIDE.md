# Chapter-Based Learning System

## Overview

The Duolingo clone now implements a chapter-based learning system where each chapter contains exactly 5 lessons. Each lesson awards different amounts of XP based on its position within the chapter, and hearts are awarded based on completing XP milestones (quests).

## XP Reward System

Each chapter consists of 5 lessons with the following XP rewards:

- **Lesson 1**: 20 XP
- **Lesson 2**: 50 XP  
- **Lesson 3**: 100 XP
- **Lesson 4**: 250 XP
- **Lesson 5**: 500 XP

### Proportional XP Awards

- **Full Completion**: Students receive the full XP amount when they complete 100% of a lesson
- **Partial Completion**: Students receive proportional XP based on their completion percentage
  - Example: 50% completion of Lesson 4 = 125 XP (250 × 0.5)
  - Example: 75% completion of Lesson 2 = 37.5 XP (50 × 0.75)

## Heart System (Quest-Based)

Hearts are now awarded based on completing XP milestones (quests), not individual lessons:

- **1 Heart**: Complete "Earn 20 XP" quest (reach 20 total XP)
- **2 Hearts**: Complete "Earn 50 XP" quest (reach 50 total XP)
- **3 Hearts**: Complete "Earn 100 XP" quest (reach 100 total XP)
- **4 Hearts**: Complete "Earn 250 XP" quest (reach 250 total XP)
- **5 Hearts**: Complete "Earn 500 XP" quest (reach 500 total XP)

### Heart Calculation Rules

- Hearts are calculated automatically based on total XP earned
- Hearts cannot be lost through wrong answers (they're milestone-based)
- Maximum of 5 hearts total
- Hearts display shows current hearts out of 5 (e.g., "3 / 5 Hearts")

## Quest Progress Integration

The quest progress bars update in real-time based on the total XP earned across all lessons:

- **Earn 20 XP**: Completes when user reaches 20 total XP → **1 Heart**
- **Earn 50 XP**: Completes when user reaches 50 total XP → **2 Hearts**
- **Earn 100 XP**: Completes when user reaches 100 total XP → **3 Hearts**
- **Earn 250 XP**: Completes when user reaches 250 total XP → **4 Hearts**
- **Earn 500 XP**: Completes when user reaches 500 total XP → **5 Hearts**

## Visual Indicators

### Hearts Display
- **Multiple Heart Icons**: Shows 5 heart icons in a row
- **Active Hearts**: Filled red hearts for earned hearts
- **Inactive Hearts**: Grayed out hearts for unearned hearts
- **Text Format**: "X / 5 Hearts" (e.g., "3 / 5 Hearts")

### Lesson Buttons
- **Clean Design**: No XP or number badges on lesson icons
- **Progress Ring**: Shows completion percentage for current lesson
- **Color Coding**:
  - Green: Fully completed lessons
  - Blue: Current active lesson
  - Yellow: Available but not started
  - Gray: Locked lessons

### Chapter Organization
- Every 5 lessons forms a complete chapter
- XP rewards reset for each new chapter (Lesson 6 = Lesson 1 of Chapter 2)

## Database Schema

### New Tables
- `lesson_progress`: Tracks individual lesson completion and XP earned
- `lessons.xp_reward`: Stores the XP reward for each lesson
- `user_progress.active_lesson_id`: Tracks the user's current lesson

### Migration
Run the migration script to update existing data:
```bash
node run-migration.js
```

## Implementation Details

### Key Functions
- `calculateHeartsFromXp(totalXp)`: Calculates hearts based on total XP
- `calculateProportionalXp(lessonOrder, percentage)`: Calculates partial XP
- `lessonCompletion(lessonId)`: Handles lesson completion and rewards

### Lesson Completion Flow
1. Calculate completion percentage based on completed challenges
2. Determine lesson position within chapter (1-5)
3. Calculate proportional XP based on completion percentage
4. Update user's total XP
5. Recalculate hearts based on new total XP
6. Update quest progress
7. Advance to next lesson if fully completed

## Benefits

1. **Milestone-Based Progress**: Hearts represent significant achievements
2. **No Heart Loss**: Hearts can't be lost, only gained through progress
3. **Clear Goals**: Visual connection between quests and heart rewards
4. **Motivation**: Each quest completion gives tangible reward (heart)
5. **Simplified UI**: Clean lesson icons without clutter

## Example Progression

- **Start**: 0 XP, 0/5 Hearts
- **Complete Lesson 1**: 20 XP, 1/5 Hearts (20 XP quest complete)
- **Complete Lesson 2**: 70 XP, 2/5 Hearts (50 XP quest complete)
- **Complete Lesson 3**: 170 XP, 3/5 Hearts (100 XP quest complete)
- **Complete Lesson 4**: 420 XP, 4/5 Hearts (250 XP quest complete)
- **Complete Lesson 5**: 920 XP, 5/5 Hearts (500 XP quest complete)

## Testing

To test the system:
1. Complete challenges within lessons to earn XP
2. Watch quest progress bars fill up
3. See hearts automatically awarded when reaching XP milestones
4. Verify heart display shows correct format (X / 5 Hearts)