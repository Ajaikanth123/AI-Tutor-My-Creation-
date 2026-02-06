# Lesson Playlists Guide

## Overview
The C Programming course now supports multiple video playlists for different lessons. Each lesson (identified by `lessonId`) can have its own unique set of YouTube videos.

## How It Works

### Playlist Structure
The quiz component (`app/lesson/quiz.tsx`) uses a mapping system to assign playlists to specific lesson IDs:

**Playlist 1** (Lesson ID: 16 - First "Start" node in C Programming)
- Video 1: Unit – Problem Solving Technique: Algorithm, Pseudo-code & Flowchart
- Video 2: Unit – Problem Solving Technique: Sequential, Decisions & Loops
- Video 3: C Programming Complete Tutorial

**Playlist 2** (Lesson ID: 17 - Second "Start" node in C Programming)
- Video 1: C Programming Tutorial - Part 1 (https://youtu.be/URZYJlO3tbE)
- Video 2: C Programming Tutorial - Part 2 (https://youtu.be/TQx74C27Vu4)
- Video 3: C Programming Tutorial - Part 3 (https://youtu.be/JAbBI4UwwX4)

### Dynamic Playlist Selection
The component uses a mapping object to select the correct playlist:
```typescript
const lessonPlaylists: Record<number, Array<{ id: string; title: string; duration: string }>> = {
  16: [...playlist1Videos],
  17: [...playlist2Videos],
};

const playlistVideos = lessonPlaylists[lessonId] || defaultPlaylist;
```

### Features
- ✅ Same UI/UX for all playlists
- ✅ Video player on the left with 16:9 aspect ratio
- ✅ Playlist sidebar on the right with glassmorphism design
- ✅ Click to switch between videos
- ✅ Autoplay next video functionality
- ✅ Progress tracking (Video X of Y)
- ✅ Responsive design
- ✅ Fallback to default playlist if lesson ID not found

## Finding Your Lesson IDs

To find the correct lesson IDs for your C Programming course:

1. **Open your browser's Developer Tools** (F12)
2. **Navigate to the C Programming course** in your app
3. **Click on a "Start" button** to open a lesson
4. **Check the URL** - it will show the lesson ID (e.g., `/lesson?lessonId=16`)
5. **Or check the console** - the lesson ID is logged when you open a lesson

Alternatively, you can query your database directly:
```sql
SELECT l.id, l.title, l.order, u.title as unit_title, c.title as course_title
FROM lessons l
JOIN units u ON l.unitId = u.id
JOIN courses c ON u.courseId = c.id
WHERE c.title = 'C Programming'
ORDER BY u.order, l.order;
```

## Adding More Playlists

To add additional playlists for other lessons:

1. Find the lesson ID (see above)
2. Add a new entry to the `lessonPlaylists` object in `app/lesson/quiz.tsx`:
```typescript
const lessonPlaylists: Record<number, Array<{ id: string; title: string; duration: string }>> = {
  16: [...], // Playlist 1
  17: [...], // Playlist 2
  18: [      // NEW Playlist 3
    { id: "VIDEO_ID_1", title: "Video Title 1", duration: "Video 1" },
    { id: "VIDEO_ID_2", title: "Video Title 2", duration: "Video 2" },
  ],
};
```

## Course-Specific Implementation

This feature is implemented in the shared quiz component but only affects lessons that have custom playlists defined. Other courses and lessons without custom playlists will use the default playlist.
