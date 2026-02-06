# Video Content Management System (CMS) Guide

## Overview
All video playlists are now managed in one central file: `config/video-playlists.ts`

This makes it easy to add, update, or organize videos for all your lessons.

## How to Add Videos

### Step 1: Find Your Lesson ID

Run this command to see all lesson IDs:
```bash
npx tsx scripts/find-lesson-ids.ts
```

Or check the URL when you click a START button:
```
http://localhost:3000/lesson?lessonId=16
                                      ^^
                                This is your lesson ID
```

### Step 2: Get YouTube Video ID

From a YouTube URL, extract the video ID:

**Format 1:**
```
https://youtu.be/URZYJlO3tbE?si=xI-_AuRKU-Wtc3Ap
                 ^^^^^^^^^^^
            This is the video ID
```

**Format 2:**
```
https://www.youtube.com/watch?v=URZYJlO3tbE
                                ^^^^^^^^^^^
                           This is the video ID
```

### Step 3: Add to CMS File

Open `config/video-playlists.ts` and add your playlist:

```typescript
{
  lessonId: 18,  // Your lesson ID
  lessonName: "Unit 1 - Lesson 3: Advanced C Programming",
  courseName: "C Programming",
  videos: [
    {
      id: "VIDEO_ID_1",
      title: "Your Video Title 1",
      duration: "Video 1"
    },
    {
      id: "VIDEO_ID_2",
      title: "Your Video Title 2",
      duration: "Video 2"
    },
    {
      id: "VIDEO_ID_3",
      title: "Your Video Title 3",
      duration: "Video 3"
    }
  ]
},
```

## Example: Adding Physics Videos

```typescript
{
  lessonId: 1,
  lessonName: "Unit 1 - Lesson 1: Introduction to Physics",
  courseName: "Physics",
  videos: [
    {
      id: "abc123xyz",
      title: "Newton's Laws of Motion",
      duration: "Video 1"
    },
    {
      id: "def456uvw",
      title: "Force and Acceleration",
      duration: "Video 2"
    }
  ]
},
```

## Course Lesson ID Ranges

Based on the database seed (6 courses × 5 units × 5 lessons):

| Course | Approximate Lesson ID Range |
|--------|----------------------------|
| Physics | 1-25 |
| Chemistry | 26-50 |
| Communicative English | 51-75 |
| C Programming | 76-100 |
| Tamil | 101-125 |
| Engineering Mathematics | 126-150 |

**Note:** Run `npx tsx scripts/find-lesson-ids.ts` to get exact IDs for your database.

## Features

### Automatic Playlist Loading
The system automatically loads the correct playlist based on the lesson ID. No need to modify quiz components!

### Fallback System
If no playlist is found for a lesson ID, it uses a default playlist so nothing breaks.

### Helper Functions

```typescript
// Get videos for a specific lesson
const videos = getPlaylistByLessonId(16);

// Get full playlist info
const info = getPlaylistInfo(16);

// Get all playlists for a course
const cPlaylists = getPlaylistsByCourse("C Programming");

// Get list of all courses
const courses = getAllCourses();
```

## Tips

1. **Keep video titles descriptive** - They appear in the playlist sidebar
2. **Use consistent naming** - Makes it easier to manage
3. **Test after adding** - Click the lesson to verify videos load correctly
4. **Organize by course** - Use comments to separate different courses
5. **Document your playlists** - Add notes about what each playlist covers

## Troubleshooting

**Problem:** Videos don't show uphttps://youtu.be/CRk7NzQdp40?si=uw6AcxR3i6dmzY3D
- **Solution:** Check that the lesson ID is correct and matches your database

**Problem:** Wrong videos play
- **Solution:** Verify the video IDs are correct (no extra characters)

**Problem:** Default playlist shows instead
- **Solution:** Make sure you added the playlist to the `VIDEO_PLAYLISTS` array

## Next Steps

1. Find all your lesson IDs using the helper script
2. Organize your video links from the PDF files
3. Add playlists to `config/video-playlists.ts`
4. Test each lesson to verify videos load correctly

That's it! Your video CMS is ready to use. 🎉
