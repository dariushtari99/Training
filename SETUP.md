# Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the server:**
   ```bash
   npm start
   ```

3. **Open in browser:**
   - Meme Creator: http://localhost:3000/meme.html
   - Landing Page: http://localhost:3000/index.html

## Instant DB Integration

Your Instant DB App ID is: `bb42478f-e531-4a11-81ff-0288ea56d2a8`

### Current Implementation

The app uses a hybrid approach for Instant DB:

1. **Frontend Integration**: The `meme-api.js` file provides an API wrapper that:
   - Attempts to use the backend API if available
   - Falls back to localStorage for offline functionality
   - Is structured to easily integrate with Instant DB's React SDK when needed

2. **Backend Server**: The Express server provides:
   - Health check endpoint
   - API endpoints for additional server-side processing
   - Static file serving

### Data Storage

Currently, memes are stored in:
- **Primary**: localStorage (works offline)
- **Future**: Instant DB cloud storage (when React integration is added)

### Upgrading to Full Instant DB

To use Instant DB's full React SDK:

1. Install React and Instant DB React SDK:
   ```bash
   npm install react react-dom @instantdb/react
   ```

2. Convert the app to use React components
3. Use Instant DB's `useQuery` and `transact` hooks directly

The current structure is designed to make this migration straightforward.

## Project Structure

```
.
├── server/
│   └── index.js          # Express backend server
├── meme.html            # Meme creator UI
├── meme.js              # Meme creator logic
├── meme-api.js          # Instant DB API wrapper
├── package.json         # Dependencies
└── README.md            # Main documentation
```

## Features

- ✅ Create memes with images and text
- ✅ Save memes to cloud (localStorage + ready for Instant DB)
- ✅ Load saved memes
- ✅ Gallery of template images
- ✅ Drag and drop text positioning
- ✅ Download memes as PNG

## Next Steps

1. Test the application
2. Customize Instant DB schema if needed
3. Add authentication if required
4. Deploy to production

