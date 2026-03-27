# Meme Creator - Next.js 16 with Instant DB

A full-stack meme creator application built with Next.js 16 and Instant DB, featuring user authentication, meme posting, and upvoting capabilities.

## Features

- 🔐 **User Authentication** - Sign in with Instant DB auth
- 🎨 **Meme Creation** - Create memes with custom images and text
- 📤 **Meme Posting** - Post your memes to the community feed
- ⬆️ **Upvoting System** - Upvote your favorite memes
- 📱 **Responsive Design** - Works on desktop and mobile
- ⚡ **Real-time Updates** - Instant DB provides real-time synchronization

## Tech Stack

- **Framework**: Next.js 16
- **Language**: TypeScript
- **Database**: Instant DB (App ID: `bb42478f-e531-4a11-81ff-0288ea56d2a8`)
- **UI**: React 18 with inline styles

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
.
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Home page (meme feed)
│   ├── create/
│   │   └── page.tsx        # Meme creation page
│   └── globals.css         # Global styles
├── components/
│   ├── AuthButton.tsx      # Authentication button
│   ├── MemeCard.tsx        # Meme card component
│   ├── MemeCreator.tsx     # Meme creator component
│   └── MemeFeed.tsx        # Meme feed component
├── lib/
│   └── db.ts               # Instant DB configuration
└── package.json
```

## Database Schema

The app uses Instant DB with the following schema:

- **users**: User accounts with email, name, and avatar
- **memes**: Meme posts with image, text elements, and metadata
- **upvotes**: Upvote records linking users to memes

## Usage

1. **Sign In**: Click "Sign In" to authenticate with Instant DB
2. **Create Meme**: Click "Create Meme" to open the meme creator
3. **Add Image**: Upload an image or select from templates
4. **Add Text**: Enter text and customize color/size
5. **Position Text**: Click and drag text elements on the canvas
6. **Post Meme**: Add a title (optional) and click "Post Meme"
7. **Upvote**: Click the upvote button on any meme in the feed

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## Instant DB Configuration

The app is configured with Instant DB App ID: `bb42478f-e531-4a11-81ff-0288ea56d2a8`

Authentication and data operations are handled automatically by Instant DB's React hooks.

## License

ISC
