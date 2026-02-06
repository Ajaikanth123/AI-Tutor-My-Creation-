# Video Background Setup Instructions

## Step 1: Download the Video
1. Go to: https://drive.google.com/file/d/1Vyj5hQql6zwZ0u9Fl7HGhtcnQWFN5hKa/view?usp=sharing
2. Click the download button
3. Save the video file

## Step 2: Add Video to Project
1. Rename the downloaded video to: `background-video.mp4`
2. Place it in this folder: `duolingo-clone-main/public/`
3. The final path should be: `duolingo-clone-main/public/background-video.mp4`

## Step 3: Restart the Server
```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

## Video Specifications Implemented:
✅ Full-screen dynamic background
✅ Continuous looping (seamless, infinite)
✅ Silent playback (muted)
✅ Auto-start on app load
✅ Dark overlay (25% opacity) for UI clarity
✅ Fixed position across all screens
✅ Responsive scaling (16:9 to 21:9)
✅ Center-focused animation
✅ Optimized for performance

## Troubleshooting:
- If video doesn't play, check browser console for errors
- Ensure video file is named exactly: `background-video.mp4`
- Clear browser cache if needed
- Some browsers block autoplay - the component handles this gracefully

## File Locations:
- Video Component: `components/video-background.tsx`
- CSS Styles: `app/globals.css`
- Layout Integration: `app/layout.tsx`
