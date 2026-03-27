import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static('.'));

// API Routes
// Note: Instant DB is primarily frontend-focused, so main database operations
// are handled on the frontend. This backend provides additional server-side
// functionality and can be extended for file uploads, authentication, etc.

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Server is running',
    instantDBAppId: 'bb42478f-e531-4a11-81ff-0288ea56d2a8'
  });
});

// Meme endpoints - These work with the frontend Instant DB integration
// The frontend handles the actual Instant DB operations, but we can provide
// additional server-side processing if needed

// Get all memes (proxy to frontend Instant DB)
app.get('/api/memes', async (req, res) => {
  // This endpoint can be used if you want to add server-side processing
  // For now, Instant DB operations happen on the frontend
  res.json({ 
    memes: [],
    message: 'Use frontend Instant DB API for meme operations',
    note: 'Instant DB is frontend-focused and handles operations client-side'
  });
});

// Create meme (proxy endpoint)
app.post('/api/memes', async (req, res) => {
  // This endpoint can log, validate, or process memes server-side
  // before they're saved to Instant DB on the frontend
  const memeData = req.body;
  console.log('Meme data received:', { 
    hasImage: !!memeData.imageUrl,
    textElementsCount: memeData.textElements?.length || 0
  });
  
  // Return the data for frontend to save to Instant DB
  res.json({ 
    meme: memeData,
    message: 'Meme data received. Save to Instant DB on frontend.'
  });
});

// Gallery endpoints
app.get('/api/gallery', async (req, res) => {
  res.json({ 
    galleryImages: [],
    message: 'Use frontend Instant DB API for gallery operations'
  });
});

app.post('/api/gallery', async (req, res) => {
  const { name, url } = req.body;
  console.log('Gallery image received:', { name, url });
  res.json({ 
    galleryImage: { name, url },
    message: 'Gallery image data received. Save to Instant DB on frontend.'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Instant DB App ID: bb42478f-e531-4a11-81ff-0288ea56d2a8`);
});
