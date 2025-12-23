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

// Create schema - use i.schema with entities only (links can be added later if needed)
const schema = i.schema({ entities });

// Initialize Instant DB - only on client side
let dbInstance: ReturnType<typeof init> | null = null;

function initDb() {
  if (typeof window === 'undefined') {
    return null;
  }
  
  if (!dbInstance) {
    try {
      dbInstance = init({ appId: APP_ID, schema });
    } catch (error) {
      console.error('Error initializing InstantDB:', error);
      return null;
    }
  }
  return dbInstance;
}

// Initialize db on module load (client-side only)
const db = initDb();

// Export db with safe access for transactions
export const dbSafe = db || ({} as any);

// Export auth and query hooks - these are React hooks from InstantDB
export function useAuth() {
  if (!db) {
    // Return a mock that matches the hook signature
    return { user: null, signIn: () => {}, signOut: () => {} };
  }
  return db.useAuth();
}

export function useQuery(query: any) {
  if (!db) {
    return { data: null, isLoading: false };
  }
  return db.useQuery(query);
}

// Export db for transactions (use dbSafe)
export { dbSafe as db };
