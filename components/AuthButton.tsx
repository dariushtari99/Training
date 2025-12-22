'use client';

import { useAuth, db } from '@/lib/db';

export default function AuthButton() {
  const { user } = useAuth();

  if (user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '14px', color: '#666' }}>
          {user.email}
        </span>
        <button
          onClick={() => db.auth.signOut()}
          style={{
            padding: '8px 16px',
            backgroundColor: '#ef4444',
            color: 'white',
            borderRadius: '6px',
            fontSize: '14px',
          }}
        >
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => db.auth.signIn()}
      style={{
        padding: '8px 16px',
        backgroundColor: '#667eea',
        color: 'white',
        borderRadius: '6px',
        fontSize: '14px',
      }}
    >
      Sign In
    </button>
  );
}

