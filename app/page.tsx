'use client';

import { useQuery, useAuth } from '@/lib/db';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import MemeFeed from '@/components/MemeFeed';
import AuthButton from '@/components/AuthButton';

export const dynamic = 'force-dynamic';

export default function Home() {
  const { user } = useAuth();
  const router = useRouter();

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
        <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Meme Creator</h1>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <AuthButton />
          {user && (
            <button
              onClick={() => router.push('/create')}
              style={{
                padding: '10px 20px',
                backgroundColor: '#667eea',
                color: 'white',
                borderRadius: '6px',
                fontWeight: '500',
              }}
            >
              Create Meme
            </button>
          )}
        </div>
      </header>
      <MemeFeed />
    </div>
  );
}

