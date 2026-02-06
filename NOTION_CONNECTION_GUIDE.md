# 🔗 How to Connect Unit Notes, Videos, and Quizzes with Notion

This guide shows you **step-by-step** how to connect your learning units with content from Notion.

---

## 📋 Prerequisites

Before starting, make sure you have:

1. ✅ A Notion account
2. ✅ Notion Integration created (with API key)
3. ✅ Notion Database created
4. ✅ Environment variables set in `.env`

---

## 🎯 Step 1: Set Up Notion Database

### 1.1 Create a Notion Database

1. Open Notion
2. Create a new page
3. Add a **Database** (Table view)
4. Name it: "Learning Content"

### 1.2 Add Required Columns

Your database needs these **exact** column names:

| Column Name | Type | Description |
|-------------|------|-------------|
| **Name** | Title | Title of the content (auto-created) |
| **Course** | Select | Course name (e.g., "C Programming") |
| **Unit** | Select | Unit name (e.g., "Unit 1", "Unit 2") |
| **Content Type** | Select | Type: "Video", "Notes", or "Quiz" |
| **Video URL** | URL | YouTube video link |
| **Notes PDF** | Files | PDF file upload |
| **Order** | Number | Display order (1, 2, 3...) |

### 1.3 Add Select Options

**For "Course" column:**
- Add option: `C Programming`
- Add option: `Python Basics`
- Add option: `Web Development`
- (Add your courses)

**For "Unit" column:**
- Add option: `Unit 1`
- Add option: `Unit 2`
- Add option: `Unit 3`
- (Add more as needed)

**For "Content Type" column:**
- Add option: `Video`
- Add option: `Notes`
- Add option: `Quiz`

---

## 🎬 Step 2: Add Video Content

### 2.1 Create a Video Row

1. Click **"+ New"** in your Notion database
2. Fill in the fields:

```
Name: Unit 1 - Introduction to C Programming
Course: C Programming
Unit: Unit 1
Content Type: Video
Video URL: https://www.youtube.com/watch?v=KJgsSFOSQv0
Order: 1
```

### 2.2 Get YouTube URL

1. Go to YouTube
2. Find your video
3. Click **Share** → Copy link
4. Paste in **Video URL** column

**Supported formats:**
- ✅ `https://www.youtube.com/watch?v=VIDEO_ID`
- ✅ `https://youtu.be/VIDEO_ID`

---

## 📄 Step 3: Add Notes (PDF)

### 3.1 Create a Notes Row

1. Click **"+ New"** in your Notion database
2. Fill in the fields:

```
Name: Unit 1 - C Programming Notes
Course: C Programming
Unit: Unit 1
Content Type: Notes
Notes PDF: [Upload your PDF file]
Order: 2
```

### 3.2 Upload PDF

1. Click on **Notes PDF** column
2. Click **Upload**
3. Select your PDF file
4. Wait for upload to complete

---

## ❓ Step 4: Add Quiz Questions (Optional)

Currently, quizzes are **not** automatically pulled from Notion. To add this feature, you need to:

### 4.1 Extend Notion Database

Add these columns:

| Column Name | Type | Description |
|-------------|------|-------------|
| **Question** | Text | Quiz question |
| **Options** | Text | JSON array of options |
| **Correct Answer** | Text | Correct option |

### 4.2 Example Quiz Row

```
Name: Unit 1 - Quiz Question 1
Course: C Programming
Unit: Unit 1
Content Type: Quiz
Question: What is a variable in C?
Options: ["A storage location", "A function", "A loop", "A condition"]
Correct Answer: A storage location
Order: 3
```

---

## 🔧 Step 5: Configure Environment Variables

### 5.1 Get Notion Integration Token

1. Go to https://www.notion.so/my-integrations
2. Click **"+ New integration"**
3. Name it: "Duolingo Clone"
4. Copy the **Internal Integration Token**
5. It looks like: `secret_xxxxxxxxxxxxxxxxxxxxx`

### 5.2 Get Database ID

1. Open your Notion database
2. Click **Share** → **Copy link**
3. The URL looks like:
   ```
   https://www.notion.so/workspace/DATABASE_ID?v=...
   ```
4. Extract the `DATABASE_ID` (32 characters)

### 5.3 Update `.env` File

Open `.env` in your project root and add:

```env
NOTION_SECRET_KEY=secret_xxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

### 5.4 Share Database with Integration

**IMPORTANT:** You must share your database with the integration!

1. Open your Notion database
2. Click **"..."** (top right)
3. Click **"Add connections"**
4. Select your integration: "Duolingo Clone"
5. Click **Confirm**

---

## 🔗 Step 6: Connect Lessons to Notion Content

### 6.1 Update Firebase Lessons

Your lessons in Firebase need `courseName` and `unitName` fields.

**Example lesson structure:**

```javascript
{
  id: "lesson1",
  title: "Variables and Data Types",
  unitId: "unit1",
  courseName: "C Programming",  // ← Must match Notion "Course"
  unitName: "Unit 1",            // ← Must match Notion "Unit"
  order: 1,
  xpReward: 10
}
```

### 6.2 Run Seed Script (If Available)

If you have a seed script:

```bash
npm run db:seed-firebase
```

Or manually update each lesson in Firebase to include `courseName` and `unitName`.

---

## 🎨 Step 7: How the Connection Works

### 7.1 Data Flow

```
User clicks lesson
    ↓
Lesson page loads (/lesson/lesson1)
    ↓
QuizNotion component fetches lesson data
    ↓
GET /api/lessons/lesson1
Returns: { courseName: "C Programming", unitName: "Unit 1" }
    ↓
QuizNotion fetches Notion content
    ↓
GET /api/notion/content?course=C Programming&unit=Unit 1
    ↓
Notion API queries database for matching rows
    ↓
Returns: { video: {...}, notes: {...} }
    ↓
Display video player and notes button
```

### 7.2 Matching Logic

The system matches content by:
1. **Course** (exact match, case-sensitive)
2. **Unit** (exact match, case-sensitive)
3. **Content Type** (Video, Notes, Quiz)

**Example:**
- Lesson has: `courseName: "C Programming"`, `unitName: "Unit 1"`
- Notion row has: `Course: "C Programming"`, `Unit: "Unit 1"`
- ✅ **Match!** Content will be displayed

---

## ✅ Step 8: Test Your Connection

### 8.1 Test Notion API

Create a test script or use the existing one:

```bash
node scripts/test-notion-api.js
```

### 8.2 Test API Endpoint

Open browser or use curl:

```bash
curl "http://localhost:3000/api/notion/content?course=C%20Programming&unit=Unit%201"
```

Expected response:
```json
{
  "video": {
    "title": "Unit 1 - Introduction to C Programming",
    "videoUrl": "https://www.youtube.com/watch?v=..."
  },
  "notes": {
    "title": "Unit 1 - C Programming Notes",
    "pdfUrl": "https://..."
  }
}
```

### 8.3 Test in Browser

1. Start your dev server: `npm run dev`
2. Navigate to: `http://localhost:3000/learn`
3. Click on a lesson
4. You should see:
   - ✅ Video player with YouTube video
   - ✅ "View Notes (PDF)" button
   - ✅ No errors in console

---

## 🐛 Troubleshooting

### Issue: "Failed to fetch Notion content"

**Causes:**
1. ❌ Database not shared with integration
2. ❌ Wrong `NOTION_SECRET_KEY` or `NOTION_DATABASE_ID`
3. ❌ No matching content in Notion

**Solution:**
1. Check environment variables in `.env`
2. Verify database is shared with integration
3. Check Notion database has matching Course/Unit

---

### Issue: "Lesson missing courseName or unitName"

**Cause:** Firebase lesson doesn't have required fields

**Solution:**
Update lesson in Firebase:
```javascript
{
  courseName: "C Programming",
  unitName: "Unit 1"
}
```

---

### Issue: Video not playing

**Causes:**
1. ❌ Invalid YouTube URL
2. ❌ Video is private/age-restricted
3. ❌ Wrong URL format

**Solution:**
1. Use public YouTube videos
2. Use format: `https://www.youtube.com/watch?v=VIDEO_ID`
3. Test URL in browser first

---

### Issue: PDF not opening

**Causes:**
1. ❌ PDF not uploaded to Notion
2. ❌ Notion file URL expired (temporary URLs)

**Solution:**
1. Re-upload PDF to Notion
2. Notion file URLs are temporary - consider using external storage (AWS S3, Google Drive) and use URL column instead

---

## 📊 Example: Complete Setup

### Notion Database Content

| Name | Course | Unit | Content Type | Video URL | Notes PDF | Order |
|------|--------|------|--------------|-----------|-----------|-------|
| Unit 1 Video | C Programming | Unit 1 | Video | https://youtu.be/abc123 | - | 1 |
| Unit 1 Notes | C Programming | Unit 1 | Notes | - | notes.pdf | 2 |
| Unit 2 Video | C Programming | Unit 2 | Video | https://youtu.be/def456 | - | 1 |
| Unit 2 Notes | C Programming | Unit 2 | Notes | - | notes2.pdf | 2 |

### Firebase Lesson

```javascript
{
  id: "lesson1",
  title: "Introduction to C",
  courseName: "C Programming",  // Matches Notion "Course"
  unitName: "Unit 1",            // Matches Notion "Unit"
  unitId: "unit1",
  order: 1,
  xpReward: 10
}
```

### Result

When user opens `lesson1`:
- ✅ Displays Unit 1 Video from Notion
- ✅ Shows Unit 1 Notes PDF link
- ✅ Lesson completion tracked in Firebase

---

## 🚀 Quick Start Checklist

- [ ] Create Notion database with required columns
- [ ] Add Course and Unit select options
- [ ] Create Notion integration and get API key
- [ ] Get database ID from Notion URL
- [ ] Add `NOTION_SECRET_KEY` and `NOTION_DATABASE_ID` to `.env`
- [ ] Share database with integration
- [ ] Add video content (Content Type: Video)
- [ ] Add notes content (Content Type: Notes)
- [ ] Update Firebase lessons with `courseName` and `unitName`
- [ ] Test API endpoint
- [ ] Test in browser

---

## 📚 Additional Resources

- **Notion API Docs**: https://developers.notion.com/
- **Integration Guide**: `project-docs/NOTION_INTEGRATION_COMPLETE.md`
- **Setup Guide**: `project-docs/NOTION_SETUP_REQUIRED.md`

---

## 💡 Pro Tips

1. **Use consistent naming**: Keep Course and Unit names identical between Firebase and Notion
2. **Test incrementally**: Add one unit at a time and test
3. **Check console logs**: Look for detailed error messages
4. **Use Order column**: Control which video/notes appear first
5. **Backup your data**: Export Notion database regularly

---

**Need help?** Check the console logs for detailed error messages. They show exactly what's being fetched and what's failing! 🔍
