'use client';

import { useQuery } from '@/lib/db';
import { useAuth } from '@/lib/db';
import MemeCard from './MemeCard';

export default function MemeFeed() {
  const { data, isLoading } = useQuery({
    memes: {
      $: {
        order: { createdAt: 'desc' },
      },
      id: true,
      imageUrl: true,
      textElements: true,
      canvasWidth: true,
      canvasHeight: true,
      title: true,
      upvotes: true,
      createdAt: true,
      userId: true,
      memeUser: {
        id: true,
        email: true,
        name: true,
      },
      memeUpvotes: {
        id: true,
        userId: true,
      },
    },
  });

  if (isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p>Loading memes...</p>
      </div>
    );
  }

  const memes = data?.memes || [];

  if (memes.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>
          No memes yet. Be the first to create one!
        </p>
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
      gap: '20px',
      padding: '20px',
    }}>
      {memes.map((meme: any) => (
        <MemeCard key={meme.id} meme={meme} />
      ))}
    </div>
  );
}

