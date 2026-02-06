# How to Find Lesson IDs for Video Playlists

## Quick Method (Using the App)

1. **Start your development server**:
   ```bash
   npm run dev
   ```

2. **Navigate to the C Programming course** in your browser

3. **Click on any "Start" button** to open a lesson

4. **Check the browser's address bar** - you'll see the lesson ID in the URL:
   ```
   http://localhost:3000/lesson?lessonId=16
                                          ^^
                                    This is your lesson ID!
   ```

5. **Note down the lesson IDs** for each "Start" button you want to customize

## Using the Helper Script

Run this command to see all lesson IDs for all courses:

```bash
npx tsx scripts/find-lesson-ids.ts
```

This will output something like:

```
📚 C PROGRAMMING
==================================================

  📖 Unit 1: Learn the basics of C Programming
    ✓ Lesson ID: 16 | Order: 1 | Title: Nouns
    ✓ Lesson ID: 17 | Order: 2 | Title: Verbs
    ✓ Lesson ID: 18 | Order: 3 | Title: Adjectives
    ✓ Lesson ID: 19 | Order: 4 | Title: Phrases
    ✓ Lesson ID: 20 | Order: 5 | Title: Sentences
```

## Configuring Playlists

Once you have the lesson IDs, open `app/lesson/quiz.tsx` and update the `lessonPlaylists` object:

```typescript
const lessonPlaylists: Record<number, Array<{ id: string; title: string; duration: string }>> = {
  16: [  // First lesson
    { id: "hrXRRL2IfyY", title: "Video 1 Title", duration: "Video 1" },
    { id: "eSYeHlwDCNA", title: "Video 2 Title", duration: "Video 2" },
  ],
  17: [  // Second lesson
    { id: "URZYJlO3tbE", title: "Video 1 Title", duration: "Video 1" },
    { id: "TQx74C27Vu4", title: "Video 2 Title", duration: "Video 2" },
  ],
  // Add more lessons as needed...
};
```

## YouTube Video ID

To get the YouTube video ID from a URL:

```
https://youtu.be/URZYJlO3tbE?si=xI-_AuRKU-Wtc3Ap
                 ^^^^^^^^^^^
            This is the video ID!
```

Or from a full URL:
```
https://www.youtube.com/watch?v=URZYJlO3tbE
                                ^^^^^^^^^^^
                           This is the video ID!
```

## Testing

1. Navigate to your C Programming course
2. Click on the first "Start" button → Should show Playlist 1
3. Complete the lesson and click the second "Start" button → Should show Playlist 2
4. Each playlist should have its own set of videos!

## Troubleshooting

**Problem**: The second playlist doesn't show up
- **Solution**: Make sure you're using the correct lesson ID. Use the helper script or check the URL.

**Problem**: All lessons show the same playlist
- **Solution**: Check that you've added the lesson ID to the `lessonPlaylists` object in `quiz.tsx`.

**Problem**: Videos don't play
- **Solution**: Make sure the YouTube video IDs are correct and the videos are not restricted.
