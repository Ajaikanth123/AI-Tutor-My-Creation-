# Notion Integration - Complete Implementation

## What Was Done

I've successfully integrated Notion CMS with your lesson pages. Here's what was implemented:

### 1. Updated Firebase Lesson Structure ✅
**File**: `scripts/seed-firebase-simple.ts`

Added `courseName` and `unitName` to lessons:
```typescript
{
  id: "lesson1",
  title: "Variables and Data Types",
  unitId: "unit1",
  courseName: "C Programming",  // ← NEW
  unitName: "Unit 1",            // ← NEW
  order: 1,
  xpReward: 10
}
```

### 2. Updated Lesson Interface ✅
**File**: `lib/firebase-db.ts`

Added optional fields for Notion integration:
```typescript
export interface Lesson {
  id: string;
  title: string;
  unitId: string;
  courseName?: string;  // For Notion
  unitName?: string;    // For Notion
  order: number;
  xpReward: number;
}
```

### 3. Created Lesson API Endpoint ✅
**File**: `app/api/lessons/[lessonId]/route.ts`

New endpoint to fetch lesson data from Firebase:
```
GET /api/lessons/{lessonId}
Returns: { id, title, courseName, unitName, ... }
```

### 4. Created Notion-Integrated Quiz Component ✅
**File**: `app/lesson/quiz-notion.tsx`

New component that:
- Fetches lesson data from Firebase
- Extracts courseName and unitName
- Calls Notion API with those parameters
- Displays video from Notion
- Shows notes PDF link from Notion
- Handles loading and error states

### 5. Updated Lesson Page ✅
**File**: `app/lesson/[lessonId]/page.tsx`

Changed from `Quiz` to `QuizNotion` component to use Notion integration.

## How It Works

### Data Flow
```
1. User clicks lesson button
   ↓
2. Navigate to /lesson/{lessonId}
   ↓
3. QuizNotion component loads
   ↓
4. Fetch lesson data: GET /api/lessons/{lessonId}
   Response: { courseName: "C Programming", unitName: "Unit 1", ... }
   ↓
5. Fetch Notion content: GET /api/notion/content?course=C Programming&unit=Unit 1
   Response: { video: {...}, notes: {...} }
   ↓
6. Display video player with Notion video URL
   ↓
7. Display notes button with Notion PDF URL
```

### Notion API Call
```typescript
fetch('/api/notion/content?course=C Programming&unit=Unit 1')
  .then(r => r.json())
  .then(content => {
    // content.video.videoUrl - YouTube URL
    // content.notes.pdfUrl - PDF URL
  })
```

## Next Steps

### Step 1: Update Firebase Data
Run the seed script to add courseName/unitName to existing lessons:
```bash
npm run db:seed-firebase
```

This will create lessons with the new structure.

### Step 2: Configure Notion Database
Ensure your Notion database has these exact columns:

| Column Name | Type | Values |
|-------------|------|--------|
| Course | Select | "C Programming" |
| Unit | Select | "Unit 1", "Unit 2", "Unit 3" |
| Content Type | Select | "Video" or "Notes" |
| Video URL | URL | YouTube URL |
| Notes PDF | Files | PDF file |
| Order | Number | 1, 2 |

### Step 3: Add Content to Notion
For each unit, add exactly 2 rows:

**Row 1 - Video**:
- Course: C Programming
- Unit: Unit 1
- Content Type: Video
- Video URL: https://www.youtube.com/watch?v=...
- Order: 1

**Row 2 - Notes**:
- Course: C Programming
- Unit: Unit 1
- Content Type: Notes
- Notes PDF: [Upload PDF file]
- Order: 2

### Step 4: Test the Integration

1. **Start the server** (if not running):
   ```bash
   npm run dev
   ```

2. **Navigate to a lesson**:
   - Go to http://localhost:3000/learn
   - Click on any lesson button
   - Should navigate to /lesson/{lessonId}

3. **Expected Behavior**:
   - Loading spinner appears
   - Lesson data fetched from Firebase
   - Notion content fetched
   - Video player displays with Notion video
   - Notes button appears with PDF link
   - Click "View Notes (PDF)" opens Notion PDF

4. **Check Console Logs**:
   ```
   🔍 Fetching lesson data for: {lessonId}
   📚 Lesson data: { courseName: "C Programming", unitName: "Unit 1", ... }
   🔍 Fetching Notion content for: C Programming - Unit 1
   ✅ Notion content: { video: {...}, notes: {...} }
   ```

## Troubleshooting

### Issue: "Lesson missing courseName or unitName"
**Solution**: Run `npm run db:seed-firebase` to update lessons with new fields.

### Issue: "Failed to fetch Notion content"
**Possible Causes**:
1. Notion database doesn't have content for that course/unit
2. Content Type is not exactly "Video" or "Notes"
3. Missing Video URL or Notes PDF
4. NOTION_SECRET_KEY or NOTION_DATABASE_ID not set

**Solution**: Check Notion database structure and environment variables.

### Issue: "Invalid video URL"
**Solution**: Ensure Video URL in Notion is a valid YouTube URL:
- ✅ https://www.youtube.com/watch?v=VIDEO_ID
- ✅ https://youtu.be/VIDEO_ID
- ❌ Other video platforms not supported

### Issue: Video not playing
**Solution**: 
1. Check if YouTube URL is correct
2. Check if video is not age-restricted or private
3. Try a different YouTube video

## Testing Checklist

- [ ] Firebase lessons have courseName and unitName
- [ ] Notion database has correct structure
- [ ] Notion has content for "C Programming" - "Unit 1"
- [ ] Environment variables are set (NOTION_SECRET_KEY, NOTION_DATABASE_ID)
- [ ] Server is running (npm run dev)
- [ ] Can navigate to lesson page
- [ ] Video player displays
- [ ] Notes button appears
- [ ] Clicking notes opens PDF

## API Endpoints

### 1. Get Lesson Data
```
GET /api/lessons/{lessonId}

Response:
{
  "id": "lesson1",
  "title": "Variables and Data Types",
  "courseName": "C Programming",
  "unitName": "Unit 1",
  "unitId": "unit1",
  "order": 1,
  "xpReward": 10
}
```

### 2. Get Notion Content
```
GET /api/notion/content?course=C Programming&unit=Unit 1

Response:
{
  "video": {
    "title": "Unit 1 Video",
    "videoUrl": "https://www.youtube.com/watch?v=..."
  },
  "notes": {
    "title": "Unit 1 Notes",
    "pdfUrl": "https://...pdf"
  }
}
```

## Files Modified/Created

### Created:
1. `app/lesson/quiz-notion.tsx` - New Notion-integrated Quiz component
2. `NOTION_INTEGRATION_COMPLETE.md` - This documentation

### Modified:
1. `scripts/seed-firebase-simple.ts` - Added courseName/unitName to lessons
2. `lib/firebase-db.ts` - Updated Lesson interface
3. `app/api/lessons/[lessonId]/route.ts` - Rewrote to fetch from Firebase
4. `app/lesson/[lessonId]/page.tsx` - Changed to use QuizNotion

### Existing (Unchanged):
1. `app/api/notion/content/route.ts` - Already working ✅
2. `lib/notion.ts` - Already working ✅
3. `.env` - Notion credentials already set ✅

## Success Criteria

When everything is working, you should see:
1. ✅ Lesson page loads without errors
2. ✅ Video player displays with Notion video
3. ✅ Video plays when clicked
4. ✅ "View Notes (PDF)" button appears
5. ✅ Clicking notes opens PDF in new tab
6. ✅ Console shows successful API calls
7. ✅ No "Content Not Available" error

## Next Features (Optional)

Once basic integration works, you can add:
- Multiple videos per unit (playlist)
- Video progress tracking
- Notes viewer (embed PDF instead of download)
- Quiz questions from Notion
- Additional resources from Notion
- Video transcripts from Notion
