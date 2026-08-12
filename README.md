# Adding Your Own Music Files

This Apple Music replica is set up to work with both placeholder audio files and your own music collection. Here's how to add your own files:

## Quick Start

The app currently uses placeholder audio from SoundHelix and placeholder album artwork. To use your own music:

### Step 1: Add Your Audio Files

1. Create an `audio` folder in the `public` directory:
   ```
   public/audio/
   ```

2. Copy your MP3 files into this folder:
   ```
   public/audio/song1.mp3
   public/audio/song2.mp3
   ```

### Step 2: Add Album Artwork

1. Create an `images/albums` folder in the `public` directory:
   ```
   public/images/albums/
   ```

2. Add your album artwork (recommended: 300x300px or larger, square format):
   ```
   public/images/albums/album1.jpg
   public/images/albums/album2.jpg
   ```

### Step 3: Update the Music Data

Open `src/data/musicData.js` and update the songs array with your music information:

```javascript
{
  id: 1,
  title: "Your Song Title",
  artist: "Artist Name",
  album: "Album Name",
  duration: 245, // in seconds
  trackNumber: 1,
  audioUrl: "/audio/your-song.mp3", // path to your audio file
  artworkUrl: "/images/albums/your-album-art.jpg" // path to your artwork
}
```

## Getting Duration Information

To get the duration of your audio files:

1. **On Mac**: Right-click the file → Get Info → look for "Duration"
2. **On Windows**: Right-click → Properties → Details tab → Length
3. **Using JavaScript**: You can also let the player auto-detect duration (set to 0 initially)

## Supported Audio Formats

The player uses HTML5 Audio, which supports:
- MP3 (recommended)
- WAV
- OGG
- AAC/M4A

**Note**: MP3 has the best browser compatibility.

## File Organization Tips

Organize your files for easy management:

```
public/
├── audio/
│   ├── drake-nokia.mp3
│   ├── eminem-luther.mp3
│   └── ...
└── images/
    └── albums/
        ├── scorpion.jpg
        ├── mmlp.jpg
        └── ...
```

## Example: Complete Song Entry

```javascript
{
  id: 1,
  title: "Lose Yourself",
  artist: "Eminem",
  album: "8 Mile Soundtrack",
  duration: 326, // 5:26
  trackNumber: 1,
  audioUrl: "/audio/eminem-lose-yourself.mp3",
  artworkUrl: "/images/albums/8-mile.jpg"
}
```

## Updating Albums

Update the `albums` array in `src/data/musicData.js`:

```javascript
{
  id: 1,
  title: "Album Name",
  artist: "Artist Name",
  year: 2024,
  artworkUrl: "/images/albums/album-cover.jpg",
  trackCount: 12
}
```

## Troubleshooting

### Audio Won't Play
- Check that the file path is correct (starts with `/audio/`)
- Ensure the file is in MP3 format
- Check browser console for errors
- Try playing the file directly: `http://localhost:3000/audio/your-file.mp3`

### Album Art Not Showing
- Verify the image path starts with `/images/albums/`
- Check that the image file exists
- Try a different image format (JPG or PNG)
- Ensure the image isn't corrupt

### Duration Shows as 0:00
- The player will auto-detect duration when the file loads
- You can manually set it in the data if you prefer

## Performance Tips

- **Image Size**: Keep album artwork under 500KB for faster loading
- **Image Dimensions**: Use square images (300x300px or 600x600px recommended)
- **Audio Quality**: 192kbps MP3 is a good balance between quality and file size
- **Total Library Size**: The app performs well with hundreds of songs

## Advanced: Using External URLs

You can also use external audio URLs (if you have music hosted elsewhere):

```javascript
audioUrl: "https://your-cdn.com/music/song.mp3"
```

**Note**: The external server must support CORS for this to work.

## Next Steps

After adding your music:
1. Save the changes to `musicData.js`
2. The app will automatically reload
3. Click on any song or album to start playing
4. Use keyboard shortcuts:
   - **Spacebar**: Play/Pause
   - **Arrow Left/Right**: Seek backward/forward 5 seconds
   - **Shift + Arrow Left/Right**: Previous/Next track
   - **Arrow Up/Down**: Volume control

Enjoy your personalized Apple Music replica!
