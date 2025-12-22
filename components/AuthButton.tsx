'use client';

import { useAuth } from '@/lib/db';

export default function AuthButton() {
  const { user, signIn, signOut } = useAuth();

  if (user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '14px', color: '#666' }}>
          {user.email}
        </span>
        <button
          onClick={signOut}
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
      onClick={signIn}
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

