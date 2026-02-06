# Notion Integration Analysis & Solution

## Current State

### ✅ What's Working
1. **Notion API Setup** - `/app/api/notion/content/route.ts` exists and is correctly configured
2. **Notion Client** - `lib/notion.ts` has proper authentication and query logic
3. **Environment Variables** - `NOTION_SECRET_KEY` and `NOTION_DATABASE_ID` are set in `.env`
4. **API Endpoint** - Can be called at `/api/notion/content?course=C Programming&unit=Unit 1`

### ❌ What's NOT Working
1. **Quiz Component** - Uses static `config/video-playlists.ts` instead of Notion
2. **No Notion Fetch** - Lesson pages never call the Notion API
3. **Hardcoded Content** - Videos and notes are from static config files

## Root Cause

The Quiz component (`app/lesson/quiz.tsx`) has this line:
```typescript
const playlistVideos = getPlaylistByLessonId(lessonId);
```

This fetches from **`config/video-playlists.ts`** (static file), NOT from Notion!

## The Missing Link

### What You Need
To connect Notion content to lessons, you need:

1. **Lesson → Unit Mapping** in Firebase
   - Each lesson must have: `unitId` and `courseName`
   - Example: `{ id: "lesson1", unitId: "unit1", courseName: "C Programming" }`

2. **Notion Database Structure**
   - Course: "C Programming"
   - Unit: "Unit 1", "Unit 2", etc.
   - Content Type: "Video" or "Notes"
   - Video URL: YouTube URL
   - Notes PDF: PDF file URL

3. **Fetch Notion in Quiz Component**
   - Get lesson data from Firebase
   - Extract `courseName` and `unitId`
   - Call `/api/notion/content?course={courseName}&unit={unitId}`
   - Display video and notes from Notion response

## Solution

### Step 1: Add Course/Unit Info to Lessons

Update Firebase lessons to include:
```typescript
{
  id: "lesson1",
  title: "Variables and Data Types",
  unitId: "unit1",
  courseName: "C Programming",  // ← ADD THIS
  unitName: "Unit 1",            // ← ADD THIS
  order: 1,
  xpReward: 10
}
```

### Step 2: Update Quiz Component to Fetch Notion

Replace static playlist with Notion fetch:

```typescript
// app/lesson/quiz.tsx

"use client";

import { useState, useEffect } from "react";

export const Quiz = ({ initialLessonId, ... }) => {
  const [notionContent, setNotionContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotionContent = async () => {
      try {
        // Get lesson data to extract course and unit
        const lessonResponse = await fetch(`/api/lessons/${initialLessonId}`);
        const lesson = await lessonResponse.json();
        
        // Fetch Notion content
        const notionResponse = await fetch(
          `/api/notion/content?course=${lesson.courseName}&unit=${lesson.unitName}`
        );
        const content = await notionResponse.json();
        
        setNotionContent(content);
      } catch (error) {
        console.error("Failed to fetch Notion content:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNotionContent();
  }, [initialLessonId]);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {/* Video Player */}
      <iframe src={notionContent.video.videoUrl} />
      
      {/* Notes Button */}
      <a href={notionContent.notes.pdfUrl} target="_blank">
        View Notes
      </a>
    </div>
  );
};
```

### Step 3: Create Lesson API Endpoint

Create `/app/api/lessons/[lessonId]/route.ts`:

```typescript
import { NextRequest, NextResponse } from "next/server";
import { ref, get } from "firebase/database";
import { database } from "@/lib/firebase";

export async function GET(
  request: NextRequest,
  { params }: { params: { lessonId: string } }
) {
  try {
    const lessonRef = ref(database, `lessons/${params.lessonId}`);
    const snapshot = await get(lessonRef);
    
    if (!snapshot.exists()) {
      return NextResponse.json({ error: "Lesson not found" }, { status: 404 });
    }
    
    return NextResponse.json(snapshot.val());
  } catch (error) {
    console.error("Error fetching lesson:", error);
    return NextResponse.json({ error: "Failed to fetch lesson" }, { status: 500 });
  }
}
```

## Implementation Checklist

### Phase 1: Data Structure
- [ ] Add `courseName` field to all lessons in Firebase
- [ ] Add `unitName` field to all lessons in Firebase
- [ ] Verify Notion database has matching course/unit names

### Phase 2: API Endpoints
- [ ] Create `/api/lessons/[lessonId]/route.ts` to fetch lesson data
- [ ] Test: `GET /api/lessons/{lessonId}` returns lesson with courseName/unitName
- [ ] Test: `GET /api/notion/content?course=C Programming&unit=Unit 1` returns video/notes

### Phase 3: Quiz Component
- [ ] Add `useEffect` to fetch lesson data
- [ ] Add `useEffect` to fetch Notion content
- [ ] Replace static playlist with Notion video URL
- [ ] Add Notes button with Notion PDF URL
- [ ] Add loading state
- [ ] Add error handling

## Example Notion Database Structure

| Course | Unit | Content Type | Video URL | Notes PDF | Order |
|--------|------|--------------|-----------|-----------|-------|
| C Programming | Unit 1 | Video | https://youtube.com/... | | 1 |
| C Programming | Unit 1 | Notes | | https://...pdf | 2 |
| C Programming | Unit 2 | Video | https://youtube.com/... | | 1 |
| C Programming | Unit 2 | Notes | | https://...pdf | 2 |

## Testing Flow

1. **Seed Firebase** with courseName/unitName:
   ```bash
   npm run db:seed-firebase
   ```

2. **Test Lesson API**:
   ```
   GET http://localhost:3000/api/lessons/{lessonId}
   Response: { id, title, courseName: "C Programming", unitName: "Unit 1", ... }
   ```

3. **Test Notion API**:
   ```
   GET http://localhost:3000/api/notion/content?course=C Programming&unit=Unit 1
   Response: { video: {...}, notes: {...} }
   ```

4. **Test in Browser**:
   - Navigate to lesson page
   - Should see Notion video playing
   - Should see Notes button
   - Click Notes → Opens Notion PDF

## Why It's Not Working Now

1. **Lessons don't have courseName/unitName** - Can't query Notion without these
2. **Quiz component uses static config** - Never calls Notion API
3. **No lesson API endpoint** - Can't fetch lesson data to get course/unit info

## Quick Fix (Minimal Changes)

If you want to test Notion integration quickly:

1. **Hardcode course/unit in Quiz**:
```typescript
const notionResponse = await fetch(
  `/api/notion/content?course=C Programming&unit=Unit 1`
);
```

2. **Display Notion content**:
```typescript
<iframe src={notionContent.video.videoUrl} />
<a href={notionContent.notes.pdfUrl}>View Notes</a>
```

This will prove Notion works, then you can add proper lesson → course/unit mapping.
