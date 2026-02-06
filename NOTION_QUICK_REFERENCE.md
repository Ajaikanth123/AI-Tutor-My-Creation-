# 🚀 Quick Reference: Notion Connection

## 📝 Notion Database Columns (Required)

```
✅ Name          (Title)    - Content title
✅ Course        (Select)   - "C Programming", "Python", etc.
✅ Unit          (Select)   - "Unit 1", "Unit 2", etc.
✅ Content Type  (Select)   - "Video", "Notes", "Quiz"
✅ Video URL     (URL)      - YouTube link
✅ Notes PDF     (Files)    - PDF upload
✅ Order         (Number)   - 1, 2, 3...
```

## 🔑 Environment Variables (.env)

```env
NOTION_SECRET_KEY=secret_xxxxxxxxxxxxxxxxxxxxx
NOTION_DATABASE_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## 📊 Example Notion Row (Video)

```
Name: Unit 1 - Introduction Video
Course: C Programming
Unit: Unit 1
Content Type: Video
Video URL: https://www.youtube.com/watch?v=abc123
Order: 1
```

## 📊 Example Notion Row (Notes)

```
Name: Unit 1 - Study Notes
Course: C Programming
Unit: Unit 1
Content Type: Notes
Notes PDF: [Upload PDF file]
Order: 2
```

## 🔥 Firebase Lesson Structure

```javascript
{
  id: "lesson1",
  title: "Variables and Data Types",
  courseName: "C Programming",  // ← Must match Notion
  unitName: "Unit 1",            // ← Must match Notion
  unitId: "unit1",
  order: 1,
  xpReward: 10
}
```

## 🔗 API Endpoints

### Get Lesson Data
```
GET /api/lessons/{lessonId}
Returns: { courseName, unitName, ... }
```

### Get Notion Content
```
GET /api/notion/content?course=C Programming&unit=Unit 1
Returns: { video: {...}, notes: {...} }
```

## ✅ Setup Checklist

1. [ ] Create Notion database
2. [ ] Add required columns
3. [ ] Create Notion integration (get API key)
4. [ ] Get database ID
5. [ ] Add to `.env` file
6. [ ] **Share database with integration** ⚠️
7. [ ] Add content rows in Notion
8. [ ] Update Firebase lessons with courseName/unitName
9. [ ] Test API endpoint
10. [ ] Test in browser

## 🎯 Matching Rules

**For content to display:**
- ✅ Lesson `courseName` = Notion `Course` (exact match)
- ✅ Lesson `unitName` = Notion `Unit` (exact match)
- ✅ Content Type = "Video" or "Notes"

**Example:**
```
Lesson: courseName="C Programming", unitName="Unit 1"
Notion: Course="C Programming", Unit="Unit 1"
Result: ✅ Content displays!
```

## 🐛 Common Issues

### "Failed to fetch Notion content"
- ❌ Database not shared with integration
- ❌ Wrong environment variables
- ❌ No matching content

### "Lesson missing courseName or unitName"
- ❌ Firebase lesson needs these fields

### Video not playing
- ❌ Invalid YouTube URL
- ❌ Video is private

## 🧪 Test Commands

```bash
# Test Notion API
node scripts/test-notion-api.js

# Test API endpoint
curl "http://localhost:3000/api/notion/content?course=C%20Programming&unit=Unit%201"

# Start dev server
npm run dev
```

## 📁 Key Files

```
shared/lib/notion.ts              - Notion API logic
app/api/notion/content/route.ts   - API endpoint
app/lesson/quiz-notion.tsx        - Quiz component
NOTION_CONNECTION_GUIDE.md        - Full guide
```

## 💡 Pro Tips

1. **Case-sensitive**: "Unit 1" ≠ "unit 1"
2. **Test incrementally**: Add one unit, test, repeat
3. **Check console**: Detailed error messages
4. **Use Order**: Control display sequence
5. **Share database**: Most common mistake!

---

**Need detailed help?** See `NOTION_CONNECTION_GUIDE.md`
