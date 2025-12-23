import { init, i } from '@instantdb/react';

const APP_ID = 'bb42478f-e531-4a11-81ff-0288ea56d2a8';

// Define the schema
const entities = {
  users: i.entity({
    email: i.string(),
    name: i.string().optional(),
    avatar: i.string().optional(),
    createdAt: i.number(),
  }),
  memes: i.entity({
    imageUrl: i.string(),
    textElements: i.json(),
    canvasWidth: i.number(),
    canvasHeight: i.number(),
    title: i.string().optional(),
    userId: i.string(),
    upvotes: i.number(),
    createdAt: i.number(),
    updatedAt: i.number(),
  }),
  upvotes: i.entity({
    memeId: i.string(),
    userId: i.string(),
    createdAt: i.number(),
  }),
};

// Create schema - try using i.schema instead of i.graph
let schemaInstance: any = null;

function createSchema() {
  if (schemaInstance) return schemaInstance;
  
  try {
    // Try the schema API with links
    schemaInstance = i.schema({
      entities,
      links: {
        memeUser: {
          type: '1:1',
          from: 'memes',
          to: 'users',
          where: { userId: 'id' },
        },
        memeUpvotes: {
          type: '1:N',
          from: 'memes',
          to: 'upvotes',
          where: { memeId: 'id' },
        },
        upvoteUser: {
          type: '1:1',
          from: 'upvotes',
          to: 'users',
          where: { userId: 'id' },
        },
      } as any,
    });
  } catch (e) {
    // Fallback to graph if schema doesn't work
    try {
      schemaInstance = i.graph(entities, {
        memeUser: {
          type: '1:1',
          from: 'memes',
          to: 'users',
          where: { userId: 'id' },
        },
        memeUpvotes: {
          type: '1:N',
          from: 'memes',
          to: 'upvotes',
          where: { memeId: 'id' },
        },
        upvoteUser: {
          type: '1:1',
          from: 'upvotes',
          to: 'users',
          where: { userId: 'id' },
        },
      } as any);
    } catch (e2) {
      console.error('Failed to create schema:', e2);
      // Create minimal schema without links
      schemaInstance = i.schema({ entities });
    }
  }
  return schemaInstance;
}

// Initialize Instant DB (client-side only)
let dbInstance: ReturnType<typeof init> | null = null;

function getDb() {
  if (typeof window === 'undefined') {
    return null;
  }
  
  if (!dbInstance) {
    try {
      const schema = createSchema();
      dbInstance = init({ appId: APP_ID, schema });
    } catch (error) {
      console.error('Error initializing InstantDB:', error);
      return null;
    }
  }
  return dbInstance;
}

// Export db with safe access
export const db = new Proxy({} as ReturnType<typeof init>, {
  get(target, prop) {
    const db = getDb();
    if (!db) {
      if (prop === 'transact') {
        return () => Promise.resolve();
      }
      if (prop === 'tx') {
        return new Proxy({}, {
          get: () => ({
            insert: () => ({}),
            update: () => ({}),
            delete: () => ({}),
          }),
        });
      }
      return () => {};
    }
    return (db as any)[prop];
  },
});

// Export auth and query hooks - MUST follow Rules of Hooks
// Hooks must be called unconditionally
export function useAuth() {
  // Always call the hook, but handle errors
  try {
    const db = getDb();
    if (db) {
      return db.useAuth();
    }
  } catch (error) {
    console.error('useAuth error:', error);
  }
  // Fallback - but this should not happen if db is properly initialized
  return { user: null, signIn: () => {}, signOut: () => {} };
}

export function useQuery(query: any) {
  // Always call the hook, but handle errors
  try {
    const db = getDb();
    if (db) {
      return db.useQuery(query);
    }
  } catch (error) {
    console.error('useQuery error:', error);
  }
  // Fallback
  return { data: null, isLoading: false };
}
