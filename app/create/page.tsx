'use client';

import { useAuth } from '@/lib/db';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import MemeCreator from '@/components/MemeCreator';

export const dynamic = 'force-dynamic';

export default function CreatePage() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  if (!user) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <p>Please sign in to create memes.</p>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', padding: '20px' }}>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '20px',
        backgroundColor: 'white',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
        marginBottom: '20px',
        borderRadius: '8px',
      }}>
        <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Create Meme</h1>
        <button
          onClick={() => router.push('/')}
          style={{
            padding: '8px 16px',
            backgroundColor: '#6b7280',
            color: 'white',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        >
          Back to Feed
        </button>
      </header>
      <MemeCreator />
    </div>
  );
}

