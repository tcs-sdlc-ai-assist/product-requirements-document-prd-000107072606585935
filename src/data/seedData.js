// seedData.js — Seed default users and empty posts array when localStorage is empty.

import { safeRead, safeWrite } from './localStorageHelpers';

const USERS_KEY = 'users';
const POSTS_KEY = 'posts';

/**
 * Seed the localStorage with default data if the 'users' key is missing.
 * Creates a default admin and a demo user, plus an empty posts array.
 */
export default function seedIfEmpty() {
  const existingUsers = safeRead(USERS_KEY, null);

  if (Array.isArray(existingUsers) && existingUsers.length > 0) {
    // Data already exists — do not overwrite.
    return;
  }

  const defaultUsers = [
    { username: 'admin', password: 'admin', role: 'admin' },
    { username: 'alice', password: '1234', role: 'user' },
  ];

  safeWrite(USERS_KEY, defaultUsers);

  // Initialise empty posts array if it doesn't already exist.
  const existingPosts = safeRead(POSTS_KEY, null);
  if (!Array.isArray(existingPosts)) {
    safeWrite(POSTS_KEY, []);
  }
}
