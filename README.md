# StreamMW Audio Streaming Platform

Welcome to StreamMW, a professional audio streaming platform for beats and music.

## Features

- **Genre-based Streaming**: Browse beats organized by genre (Hip Hop, Trap, R&B, Afro, Pop, Lo-Fi)
- **Enhanced Audio Player**: Full-featured audio player with progress bar, volume control, and playback controls
- **Responsive Design**: Works on all devices from mobile to desktop
- **Professional UI**: Modern, sleek design with smooth animations and transitions
- **Search Functionality**: Find beats, artists, and genres quickly
- **Social Features**: Like and share your favorite beats

## File Structure

```
StreamMW/
├── index.html          # Main landing page
├── stream.html         # Audio streaming page with all genres
├── style.css           # Main stylesheet
├── script.js           # JavaScript functionality
├── audio/              # Audio files directory
│   └── README.md       # Audio files instructions
└── README.md           # This file
```

## Setup Instructions

1. **Add Audio Files**: 
   - Place your audio files in the `audio/` directory
   - Use the filenames specified in `audio/README.md`
   - Supported formats: MP3, WAV, OGG

2. **Customize Content**:
   - Modify `index.html` to update the main landing page
   - Update beat information in `stream.html`
   - Adjust styles in `style.css`
   - Enhance functionality in `script.js`

3. **Launch**:
   - Open `index.html` in a web browser to start using the platform

## Audio Player Features

- **Play/Pause**: Click the play button on any beat card
- **Progress Control**: Click anywhere on the progress bar to seek
- **Volume Control**: Adjust volume using the slider
- **Like/Share**: Save favorites and share beats with others
- **Genre Navigation**: Quick access to different music genres

## Customization

### Adding New Beats
1. Add audio files to the `audio/` directory
2. Update `stream.html` with new beat cards
3. Ensure each card has:
   - Unique filename in the `src` attribute
   - Appropriate genre section
   - Descriptive title and producer information

### Styling
- Modify colors in `style.css` under the "Music Card" section
- Adjust animations in the `@keyframes` sections
- Change layout by modifying the grid templates

### Functionality
- Extend JavaScript in `script.js` to add new features
- Customize notifications in the `showNotification` function
- Modify search functionality in `initSearchForm`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Support

For issues or questions, please contact:
- Email: cupicsart@gmail.com
- Phone: +265-992-907-052

## License

This project is proprietary to StreamMW. All rights reserved.