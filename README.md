# Valentine Surprise Website ❤️

A premium, cinematic Valentine's Day surprise website built with React, TailwindCSS, and Framer Motion.

## 🚀 How to Run

1.  Open a terminal in this folder.
2.  Run `npm install` (if you haven't already).
3.  Run `npm run dev`.
4.  Open the local URL (usually `http://localhost:5173`).

## 🎨 Customization Guide

### 1. Music 🎵
- Find your favorite romantic song (MP3 format).
- Rename it to `love.mp3`.
- Place it inside the `public/` folder, replacing the existing file if any.

### 2. Photos 📸
- Collect your favorite couple photos.
- Place them inside the `public/photos/` folder (create the folder if it doesn't exist).
- Open `src/components/PhotoSlideshow.jsx`.
- Update the `PHOTOS` array with your filenames:
  ```javascript
  const PHOTOS = [
    "/photos/us1.jpg",
    "/photos/trip.jpg",
    "/photos/date.png"
  ];
  ```

### 3. Message 💌
- Open `src/App.jsx`.
- Search for the `<p>` tag inside the "Message" section.
- Replace the text with your own heartfelt message.

## ✨ Features
- **Cinematic Intro**: Emotional fading text sequence.
- **Interactive Gift Box**: Tap to reveal the surprise.
- **Floating Hearts**: Beautiful background animation.
- **Photo Slideshow**: Auto-playing memories.
- **Mobile Responsive**: Looks great on phones and desktops.

Happy Valentine's Day! 💖
