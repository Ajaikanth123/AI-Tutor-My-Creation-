# 🎯 Notion Database Setup Prompt

Copy and paste this into ChatGPT or Claude to help you set up your Notion database:

---

## 📋 Prompt for AI Assistant

```
I need help setting up a Notion database for my learning management system. 

The database will store educational content (videos, notes, and quizzes) for different courses and units.

Please help me create a Notion database with the following structure:

**Database Name:** Learning Content

**Required Columns:**

1. **Name** (Title) - The title/name of the content
2. **Course** (Select) - The course this content belongs to
   - Options: C Programming, Python Basics, Web Development, Data Structures
3. **Unit** (Select) - The unit within the course
   - Options: Unit 1, Unit 2, Unit 3, Unit 4, Unit 5
4. **Content Type** (Select) - Type of content
   - Options: Video, Notes, Quiz
5. **Video URL** (URL) - YouTube video link (for Video content type)
6. **Notes PDF** (Files & media) - PDF file upload (for Notes content type)
7. **Order** (Number) - Display order (1, 2, 3...)
8. **Status** (Select) - Content status
   - Options: Draft, Published, Archived

**Sample Data:**

Please create 6 sample rows:

Row 1:
- Name: C Programming - Unit 1 Introduction Video
- Course: C Programming
- Unit: Unit 1
- Content Type: Video
- Video URL: https://www.youtube.com/watch?v=KJgsSFOSQv0
- Order: 1
- Status: Published

Row 2:
- Name: C Programming - Unit 1 Study Notes
- Course: C Programming
- Unit: Unit 1
- Content Type: Notes
- Notes PDF: [Placeholder for PDF]
- Order: 2
- Status: Published

Row 3:
- Name: Python Basics - Unit 1 Introduction Video
- Course: Python Basics
- Unit: Unit 1
- Content Type: Video
- Video URL: https://www.youtube.com/watch?v=_uQrJ0TkZlc
- Order: 1
- Status: Published

Row 4:
- Name: Python Basics - Unit 1 Study Notes
- Course: Python Basics
- Unit: Unit 1
- Content Type: Notes
- Notes PDF: [Placeholder for PDF]
- Order: 2
- Status: Published

Row 5:
- Name: Web Development - Unit 1 HTML Basics
- Course: Web Development
- Unit: Unit 1
- Content Type: Video
- Video URL: https://www.youtube.com/watch?v=pQN-pnXPaVg
- Order: 1
- Status: Published

Row 6:
- Name: Web Development - Unit 1 HTML Notes
- Course: Web Development
- Unit: Unit 1
- Content Type: Notes
- Notes PDF: [Placeholder for PDF]
- Order: 2
- Status: Published

**Additional Requirements:**

1. Set up database views:
   - Default view: Table view showing all columns
   - By Course view: Grouped by Course
   - By Content Type view: Grouped by Content Type
   - Published Only view: Filtered to show only Status = Published

2. Add database description explaining its purpose

3. Set up a template for adding new content quickly

Please provide step-by-step instructions for creating this database in Notion.
```

---

## 🔄 Update Prompt (For Adding New Content)

Use this prompt when you want to add new content to your existing database:

```
I need to add new content to my Learning Content Notion database.

**New Content Details:**

Course: [Your Course Name]
Unit: [Your Unit Name]
Content Type: [Video/Notes/Quiz]

**For Video Content:**
- Video Title: [Title]
- YouTube URL: [URL]
- Description: [Brief description]

**For Notes Content:**
- Notes Title: [Title]
- PDF File: [File name or description]
- Topics Covered: [List of topics]

**For Quiz Content:**
- Quiz Title: [Title]
- Number of Questions: [Number]
- Topics Tested: [List of topics]

Please help me format this correctly for my Notion database and suggest the appropriate Order number based on existing content.
```

---

## 📊 Bulk Update Prompt

Use this to update multiple entries at once:

```
I need to bulk update content in my Learning Content Notion database.

**Update Type:** [Choose one: Add new course, Add new unit, Update video URLs, Update status]

**Details:**

[Provide specific details about what you want to update]

**Example for adding a new course:**
- New Course Name: Data Structures
- Units: Unit 1 (Arrays), Unit 2 (Linked Lists), Unit 3 (Trees)
- Content per unit: 1 video + 1 PDF notes

Please create a structured list of all rows I need to add to my Notion database.
```

---

## 🎨 Notion Database Template

### Database Properties Configuration

```yaml
Database Name: Learning Content
Icon: 📚
Cover: [Optional - choose a relevant image]

Properties:
  - Name:
      Type: Title
      
  - Course:
      Type: Select
      Options:
        - C Programming (Color: Orange)
        - Python Basics (Color: Blue)
        - Web Development (Color: Green)
        - Data Structures (Color: Purple)
        - Algorithms (Color: Red)
        
  - Unit:
      Type: Select
      Options:
        - Unit 1 (Color: Gray)
        - Unit 2 (Color: Gray)
        - Unit 3 (Color: Gray)
        - Unit 4 (Color: Gray)
        - Unit 5 (Color: Gray)
        
  - Content Type:
      Type: Select
      Options:
        - Video (Color: Red)
        - Notes (Color: Yellow)
        - Quiz (Color: Green)
        
  - Video URL:
      Type: URL
      
  - Notes PDF:
      Type: Files & media
      
  - Order:
      Type: Number
      Format: Number
      
  - Status:
      Type: Select
      Options:
        - Draft (Color: Gray)
        - Published (Color: Green)
        - Archived (Color: Red)
        
  - Created:
      Type: Created time
      
  - Last Edited:
      Type: Last edited time
```

---

## 🚀 Quick Add Template

Save this as a template in your Notion database:

```
Template Name: New Video Content

Properties:
  Name: [Course] - [Unit] [Topic] Video
  Course: [Select from dropdown]
  Unit: [Select from dropdown]
  Content Type: Video
  Video URL: https://www.youtube.com/watch?v=
  Order: [Next available number]
  Status: Draft
```

```
Template Name: New Notes Content

Properties:
  Name: [Course] - [Unit] Study Notes
  Course: [Select from dropdown]
  Unit: [Select from dropdown]
  Content Type: Notes
  Notes PDF: [Upload file]
  Order: [Next available number]
  Status: Draft
```

---

## 📝 Content Update Checklist

When adding new content, follow this checklist:

```
□ Determine Course and Unit
□ Choose Content Type (Video/Notes/Quiz)
□ Create descriptive Name
□ Add Video URL (if video) or Upload PDF (if notes)
□ Set Order number (videos = 1, notes = 2, quiz = 3)
□ Set Status to Published when ready
□ Verify Course and Unit match Firebase lesson data
□ Test content displays correctly in app
```

---

## 🔍 Validation Prompt

Use this to validate your Notion setup:

```
Please review my Notion database setup and check for:

1. **Column Names:** Are all required columns present with exact names?
   - Name, Course, Unit, Content Type, Video URL, Notes PDF, Order

2. **Select Options:** Do the Course and Unit options match my Firebase data?
   - Firebase courses: [List your courses]
   - Firebase units: [List your units]

3. **Data Consistency:** Is the data formatted correctly?
   - Video URLs are valid YouTube links
   - Content Type matches the content provided
   - Order numbers are sequential

4. **Integration Setup:**
   - Is the database shared with my Notion integration?
   - Are environment variables set correctly?

Please provide a checklist of any issues found.
```

---

## 💡 AI Assistant Prompts for Specific Tasks

### Add a Complete Course

```
Create a complete course structure for my Notion database:

Course Name: [Your Course]
Number of Units: [Number]
Content per Unit: 1 video + 1 notes PDF

For each unit, provide:
- Suggested video topics
- Suggested notes topics
- Recommended YouTube video searches
- Order numbers

Format as a table I can copy into Notion.
```

### Update Video URLs

```
I need to update video URLs for existing content.

Current entries:
[List your current entries]

Please suggest:
1. High-quality YouTube videos for each topic
2. Alternative video sources if primary is unavailable
3. Video duration and quality check

Format as: Course | Unit | Topic | Recommended Video URL
```

### Generate Quiz Content

```
Create quiz content for my Notion database:

Course: [Course Name]
Unit: [Unit Name]
Topics Covered: [List topics]

Generate:
- 10 multiple choice questions
- 4 options per question
- Correct answer marked
- Difficulty level (Easy/Medium/Hard)

Format for Notion database entry.
```

---

## 📋 Sample Notion Database (Copy-Paste Ready)

```
| Name | Course | Unit | Content Type | Video URL | Order | Status |
|------|--------|------|--------------|-----------|-------|--------|
| C Programming - Unit 1 Introduction | C Programming | Unit 1 | Video | https://youtu.be/KJgsSFOSQv0 | 1 | Published |
| C Programming - Unit 1 Notes | C Programming | Unit 1 | Notes | [PDF] | 2 | Published |
| C Programming - Unit 2 Data Types | C Programming | Unit 2 | Video | https://youtu.be/example | 1 | Published |
| C Programming - Unit 2 Notes | C Programming | Unit 2 | Notes | [PDF] | 2 | Published |
| Python - Unit 1 Introduction | Python Basics | Unit 1 | Video | https://youtu.be/_uQrJ0TkZlc | 1 | Published |
| Python - Unit 1 Notes | Python Basics | Unit 1 | Notes | [PDF] | 2 | Published |
```

---

## 🎯 Next Steps After Setup

1. **Share with Integration:**
   ```
   Database → ... → Add connections → [Your Integration]
   ```

2. **Test API Connection:**
   ```bash
   curl "http://localhost:3000/api/notion/content?course=C%20Programming&unit=Unit%201"
   ```

3. **Verify in App:**
   - Navigate to a lesson
   - Check video displays
   - Check notes button appears

---

**Pro Tip:** Save these prompts in a Notion page for quick access when updating content! 📌
