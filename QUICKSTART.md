# Quick Start Guide

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Features Overview

### Authentication
- Click "Sign In" to authenticate with Instant DB
- No password required - Instant DB handles authentication
- Your email is used as your identity

### Creating Memes
1. Sign in first
2. Click "Create Meme" button
3. Upload an image or select from templates
4. Add text elements with custom colors and sizes
5. Drag text to position it on the canvas
6. Add a title (optional)
7. Click "Post Meme" to share

### Viewing & Upvoting
- Browse memes on the home page
- Click the upvote button (▲) to upvote memes
- Memes are sorted by creation date (newest first)
- See upvote counts and who created each meme

## Project Structure

- `app/` - Next.js app router pages
- `components/` - React components
- `lib/db.ts` - Instant DB configuration

## Instant DB App ID

Your app uses Instant DB with App ID: `bb42478f-e531-4a11-81ff-0288ea56d2a8`

All data is stored in Instant DB cloud and syncs in real-time.

