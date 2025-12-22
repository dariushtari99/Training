'use client';

import { useAuth } from '@/lib/db';

export default function AuthButton() {
  const auth = useAuth() as any;
  const { user } = auth;

  if (user) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <span style={{ fontSize: '14px', color: '#666' }}>
          {user.email}
        </span>
        <button
          onClick={() => auth.signOut?.()}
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
      onClick={() => auth.signIn?.()}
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

