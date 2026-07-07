// userStorage.js — User CRUD backed by localStorage.

import { safeRead, safeWrite, clearKey } from './localStorageHelpers';

const USERS_KEY = 'users';

/** Default admin account seeded when no users exist. */
const DEFAULT_ADMIN = { username: 'admin', password: 'admin', role: 'admin' };

/**
 * Return the array of users from localStorage.
 * If the key is missing or empty, seeds the default admin and returns [admin].
 *
 * @returns {Array<{username: string, password: string, role: string}>}
 */
export function getUsers() {
  let users = safeRead(USERS_KEY, null);

  if (!Array.isArray(users) || users.length === 0) {
    users = [DEFAULT_ADMIN];
    safeWrite(USERS_KEY, users);
  }

  return users;
}

/**
 * Create a new user after validation.
 *
 * @param {{username: string, password: string, role: string}} param0
 * @returns {{success: boolean, data?: object, error?: string}}
 */
export function createUser({ username, password, role }) {
  // --- validation ---
  if (!username || typeof username !== 'string' || username.trim() === '') {
    return { success: false, error: 'Username is required and must be non-empty.' };
  }

  if (!password || typeof password !== 'string' || password.trim() === '') {
    return { success: false, error: 'Password is required and must be non-empty.' };
  }

  if (role !== 'admin' && role !== 'user') {
    return { success: false, error: 'Role must be either "admin" or "user".' };
  }

  const users = getUsers();

  const trimmedUsername = username.trim();
  const exists = users.some(
    (u) => u.username.toLowerCase() === trimmedUsername.toLowerCase(),
  );
  if (exists) {
    return { success: false, error: `Username "${trimmedUsername}" is already taken.` };
  }

  // --- persist ---
  const newUser = { username: trimmedUsername, password, role };
  users.push(newUser);

  const result = safeWrite(USERS_KEY, users);
  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true, data: newUser };
}

/**
 * Delete a user by username.
 * Blocks deletion of the default 'admin' account and self-deletion.
 *
 * @param {string} username - Username to delete.
 * @returns {{success: boolean, error?: string}}
 */
export function deleteUser(username) {
  if (!username || typeof username !== 'string') {
    return { success: false, error: 'Username is required.' };
  }

  const trimmed = username.trim();

  // Block deletion of the default admin.
  if (trimmed.toLowerCase() === 'admin') {
    return { success: false, error: 'Cannot delete the default admin account.' };
  }

  // Block self-deletion — check the current session.
  try {
    const sessionRaw = safeRead('session', null);
    if (sessionRaw && sessionRaw.username && sessionRaw.username.toLowerCase() === trimmed.toLowerCase()) {
      return { success: false, error: 'Cannot delete your own account while logged in.' };
    }
  } catch (_) {
    // If we can't read the session, proceed with deletion.
  }

  const users = getUsers();
  const index = users.findIndex(
    (u) => u.username.toLowerCase() === trimmed.toLowerCase(),
  );

  if (index === -1) {
    return { success: false, error: `User "${trimmed}" not found.` };
  }

  users.splice(index, 1);
  const result = safeWrite(USERS_KEY, users);
  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true };
}
