'use client';

import { useAuth, db } from '@/lib/db';
import { useState } from 'react';

interface MemeCardProps {
  meme: {
    id: string;
    imageUrl: string;
    textElements: any[];
    canvasWidth: number;
    canvasHeight: number;
    title?: string;
    upvotes: number;
    createdAt: number;
    userId: string;
    memeUser?: {
      email: string;
      name?: string;
    };
    memeUpvotes?: Array<{
      id: string;
      userId: string;
    }>;
  };
}

export default function MemeCard({ meme }: MemeCardProps) {
  const { user } = useAuth();
  const [isUpvoting, setIsUpvoting] = useState(false);
  
  const userUpvoted = user && meme.memeUpvotes?.some(
    (upvote) => upvote.userId === user.id
  );

  const handleUpvote = async () => {
    if (!user) return;
    if (isUpvoting) return;

    setIsUpvoting(true);
    try {
      if (userUpvoted) {
        // Remove upvote
        const upvote = meme.memeUpvotes?.find((u) => u.userId === user.id);
        if (upvote) {
          await db.transact([
            db.tx.upvotes[upvote.id].delete(),
            db.tx.memes[meme.id].update({
              upvotes: Math.max(0, meme.upvotes - 1),
            }),
          ]);
        }
      } else {
        // Add upvote
        await db.transact([
          (db.tx.upvotes as any).insert({
            memeId: meme.id,
            userId: user.id,
            createdAt: Date.now(),
          }),
          db.tx.memes[meme.id].update({
            upvotes: meme.upvotes + 1,
          }),
        ]);
      }
    } catch (error) {
      console.error('Error upvoting:', error);
    } finally {
      setIsUpvoting(false);
    }
  };

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '16px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
    }}>
      {meme.title && (
        <h3 style={{ fontSize: '18px', fontWeight: '600' }}>{meme.title}</h3>
      )}
      
      <div style={{
        position: 'relative',
        width: '100%',
        paddingTop: `${(meme.canvasHeight / meme.canvasWidth) * 100}%`,
        backgroundColor: '#f0f0f0',
        borderRadius: '4px',
        overflow: 'hidden',
      }}>
        <img
          src={meme.imageUrl}
          alt={meme.title || 'Meme'}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'contain',
          }}
        />
        {/* Render text elements overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}>
          {meme.textElements.map((element: any, index: number) => (
            <div
              key={index}
              style={{
                position: 'absolute',
                left: `${(element.x / meme.canvasWidth) * 100}%`,
                top: `${(element.y / meme.canvasHeight) * 100}%`,
                transform: 'translate(-50%, -50%)',
                color: element.color || '#ffffff',
                fontSize: `${(element.fontSize / meme.canvasWidth) * 100}vw`,
                fontWeight: 'bold',
                textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                whiteSpace: 'nowrap',
              }}
            >
              {element.text}
            </div>
          ))}
        </div>
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '14px',
        color: '#666',
      }}>
        <div>
          <span>By {meme.memeUser?.name || meme.memeUser?.email || 'Anonymous'}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={handleUpvote}
            disabled={!user || isUpvoting}
            style={{
              padding: '4px 8px',
              backgroundColor: userUpvoted ? '#667eea' : '#e5e7eb',
              color: userUpvoted ? 'white' : '#666',
              borderRadius: '4px',
              fontSize: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: user ? 'pointer' : 'not-allowed',
              opacity: isUpvoting ? 0.6 : 1,
            }}
          >
            <span>▲</span>
            <span>{meme.upvotes}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

