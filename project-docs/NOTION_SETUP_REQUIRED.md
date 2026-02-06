# Notion Setup Required

## ✅ What's Done

1. ✅ Firebase Rules updated with indexes
2. ✅ Lesson page fixed (no more stuck loading)
3. ✅ Database seeded with courseName and unitName
4. ✅ Server restarted

## 🔧 What You Need to Do Now

### Configure Your Notion Database

Your Notion database needs content for the lessons to display video and notes.

#### Required Columns in Notion

Make sure your Notion database has these exact column names:

| Column Name | Type | Required |
|-------------|------|----------|
| Course | Select | Yes |
| Unit | Select | Yes |
| Content Type | Select | Yes |
| Video URL | URL | For videos |
| Notes PDF | Files | For notes |
| Order | Number | Yes |

#### Add Content for Unit 1

You need to add **2 rows** for each unit:

**Row 1 - Video:**
- Course: `C Programming`
- Unit: `Unit 1`
- Content Type: `Video`
- Video URL: `https://www.youtube.com/watch?v=YOUR_VIDEO_ID`
- Order: `1`

**Row 2 - Notes:**
- Course: `C Programming`
- Unit: `Unit 1`
- Content Type: `Notes`
- Notes PDF: [Upload a PDF file]
- Order: `2`

#### Example YouTube URLs

You can use any YouTube video. Examples:
- `https://www.youtube.com/watch?v=KJgsSFOSQv0` (C Programming Tutorial)
- `https://www.youtube.com/watch?v=irqbmMNs2Bo` (C Programming Full Course)

## 🧪 Testing

1. **Open your browser**: http://localhost:3000
2. **Go to Learn page**: Click on "Learn" in navigation
3. **Click a lesson**: Should navigate to `/lesson/{lessonId}`
4. **Expected behavior**:
   - If Notion has content: Video player + Notes button appear
   - If Notion missing content: Error message "This lesson is not configured for Notion content yet"

## 🐛 Troubleshooting

### Issue: "This lesson is not configured for Notion content yet"

**Cause**: Notion database doesn't have content for "C Programming" - "Unit 1"

**Solution**: Add the 2 rows (Video + Notes) to Notion as described above

### Issue: "Failed to fetch Notion content"

**Possible causes**:
1. Notion database ID is wrong in `.env`
2. Notion secret key is wrong in `.env`
3. Content Type is not exactly "Video" or "Notes" (case-sensitive)
4. Course name is not exactly "C Programming"
5. Unit name is not exactly "Unit 1"

**Solution**: 
- Check `.env` file has correct NOTION_SECRET_KEY and NOTION_DATABASE_ID
- Check Notion column values match exactly (case-sensitive)

### Issue: Video not playing

**Cause**: Invalid YouTube URL or video is private/restricted

**Solution**: Use a public YouTube video URL

## 📝 Current Database State

Firebase now has:
- 6 courses (Physics, Chemistry, English, C Programming, Tamil, Mathematics)
- 3 units (Unit 1, Unit 2, Unit 3) for C Programming
- 3 lessons in Unit 1:
  - Lesson 1: Variables and Data Types
  - Lesson 2: Operators
  - Lesson 3: Input and Output

Each lesson has:
- `courseName`: "C Programming"
- `unitName`: "Unit 1"

## 🎯 Next Steps

1. Configure Notion database with the columns above
2. Add content for "C Programming" - "Unit 1"
3. Refresh the lesson page
4. Video and notes should appear!

## 📞 Need Help?

If you see any errors, share:
1. The error message from browser console
2. Screenshot of your Notion database structure
3. The lesson URL you're trying to access
