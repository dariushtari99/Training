import { init, i } from '@instantdb/react';

const APP_ID = 'bb42478f-e531-4a11-81ff-0288ea56d2a8';

// Define the schema
export const schema = i.schema({
  entities: {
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
      upvotes: i.number().default(0),
      createdAt: i.number(),
      updatedAt: i.number(),
    }),
    upvotes: i.entity({
      memeId: i.string(),
      userId: i.string(),
      createdAt: i.number(),
    }),
  },
  relationships: {
    memeUser: i.relationship('memes', 'users', {
      userId: 'id',
    }),
    memeUpvotes: i.relationship('memes', 'upvotes', {
      memeId: 'id',
    }),
    upvoteUser: i.relationship('upvotes', 'users', {
      userId: 'id',
    }),
  },
});

// Initialize Instant DB
export const db = init({ appId: APP_ID, schema });

// Export auth and query hooks
export const useAuth = db.useAuth;
export const useQuery = db.useQuery;

export type Schema = typeof schema;
