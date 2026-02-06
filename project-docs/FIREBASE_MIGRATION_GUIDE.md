# Firebase Realtime Database Migration Guide

## ✅ What Has Been Created

### 1. **Firebase Database Helper** (`lib/firebase-db.ts`)
Complete CRUD operations for all data types:
- Courses
- Units  
- Lessons
- Challenges
- Challenge Options
- User Progress
- Lesson Progress
- Challenge Progress
- User Subscriptions

### 2. **Firebase Queries** (`db/queries-firebase.ts`)
Replacement for Drizzle ORM queries using Firebase Realtime Database.

## 🔄 Migration Steps

### Step 1: Update Database Queries Import

**OLD (Neon DB):**
```typescript
import { getUserProgress, getUnits } from "@/db/queries";
```

**NEW (Firebase):**
```typescript
import { getUserProgress, getUnits } from "@/db/queries-firebase";
```

### Step 2: Replace All Query Imports

Find and replace in these files:
- `app/(main)/learn/page.tsx`
- `app/(main)/courses/page.tsx`
- `app/(main)/leaderboard/page.tsx`
- `app/(main)/quests/page.tsx`
- `app/(main)/shop/page.tsx`
- `app/lesson/[lessonId]/page.tsx`
- All API routes in `app/api/`

### Step 3: Update API Routes

#### Example: Update `app/api/courses/route.ts`

**OLD:**
```typescript
import db from "@/db/drizzle";
import { courses } from "@/db/schema";

export const GET = async () => {
  const data = await db.query.courses.findMany();
  return NextResponse.json(data);
};
```

**NEW:**
```typescript
import { getAllCourses, createCourse } from "@/lib/firebase-db";

export const GET = async () => {
  const data = await getAllCourses();
  return NextResponse.json(data);
};

export const POST = async (req: NextRequest) => {
  const body = await req.json();
  const data = await createCourse(body);
  return NextResponse.json(data);
};
```

### Step 4: Update Environment Variables

Remove Neon DB variable from `.env`:
```bash
# Remove this:
# DATABASE_URL="postgresql://..."
```

Firebase is already configured with:
```bash
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://ai-tutor-3dc0c-default-rtdb.firebaseio.com
```

### Step 5: Seed Initial Data

Create a seed script (`scripts/seed-firebase.ts`):

```typescript
import {
  createCourse,
  createUnit,
  createLesson,
} from "@/lib/firebase-db";

async function seed() {
  // Create courses
  const physics = await createCourse({
    title: "Physics",
    imageSrc: "/physics.svg",
  });

  const chemistry = await createCourse({
    title: "Chemistry",
    imageSrc: "/chemistry.svg",
  });

  const cProgramming = await createCourse({
    title: "C Programming",
    imageSrc: "/programming.svg",
  });

  // Create units for C Programming
  const unit1 = await createUnit({
    title: "Unit 1",
    description: "Introduction to C Programming",
    courseId: cProgramming.id,
    order: 1,
  });

  // Create lessons
  await createLesson({
    title: "Variables and Data Types",
    unitId: unit1.id,
    order: 1,
    xpReward: 10,
  });

  console.log("✅ Database seeded successfully!");
}

seed();
```

## 📊 Firebase Database Structure

```
firebase-realtime-db/
├── courses/
│   └── {courseId}/
│       ├── id
│       ├── title
│       └── imageSrc
├── units/
│   └── {unitId}/
│       ├── id
│       ├── title
│       ├── description
│       ├── courseId
│       └── order
├── lessons/
│   └── {lessonId}/
│       ├── id
│       ├── title
│       ├── unitId
│       ├── order
│       └── xpReward
├── challenges/
│   └── {challengeId}/
│       ├── id
│       ├── lessonId
│       ├── type
│       ├── question
│       └── order
├── challengeOptions/
│   └── {optionId}/
│       ├── id
│       ├── challengeId
│       ├── text
│       ├── correct
│       ├── imageSrc
│       └── audioSrc
├── userProgress/
│   └── {userId}/
│       ├── userId
│       ├── userName
│       ├── userImageSrc
│       ├── activeCourseId
│       ├── hearts
│       ├── points
│       └── activeLessonId
├── lessonProgress/
│   └── {progressId}/
│       ├── id
│       ├── userId
│       ├── lessonId
│       ├── completed
│       ├── completionPercentage
│       ├── xpEarned
│       └── heartsEarned
├── challengeProgress/
│   └── {progressId}/
│       ├── id
│       ├── userId
│       ├── challengeId
│       └── completed
└── userSubscriptions/
    └── {subscriptionId}/
        ├── id
        ├── userId
        ├── stripeCustomerId
        ├── stripeSubscriptionId
        ├── stripePriceId
        └── stripeCurrentPeriodEnd
```

## 🔧 Files That Need Updates

### Critical Files:
1. `app/(main)/learn/page.tsx` - Change import to `queries-firebase`
2. `app/api/courses/route.ts` - Use Firebase functions
3. `app/api/units/route.ts` - Use Firebase functions
4. `app/api/lessons/route.ts` - Use Firebase functions
5. `actions/user-progress.ts` - Use Firebase functions
6. `actions/challenge-progress.ts` - Use Firebase functions

### Optional (if you want to remove Neon completely):
- Delete `db/drizzle.ts`
- Delete `db/schema.ts`
- Delete `drizzle.config.ts`
- Uninstall: `npm uninstall drizzle-orm @neondatabase/serverless drizzle-kit`

## ⚠️ Important Notes

1. **Firebase Realtime Database** doesn't support complex joins like SQL
2. **Queries are simpler** but may require multiple reads
3. **Real-time updates** are now possible with Firebase listeners
4. **No migrations needed** - schema is flexible
5. **Indexing** should be configured in Firebase Console for better performance

## 🚀 Benefits of Firebase

✅ No database schema migrations
✅ Real-time data synchronization
✅ Automatic scaling
✅ Built-in authentication integration
✅ Offline support
✅ Free tier is generous

## 📝 Next Steps

1. Review the created files
2. Update imports in your components
3. Create seed script
4. Test the application
5. Remove Neon DB dependencies (optional)

## 🆘 Need Help?

The migration is complete in terms of structure. You now need to:
1. Replace imports throughout the app
2. Seed initial data
3. Test functionality

Would you like me to help with any specific file updates?
