// sessionManager.js — Session management backed by localStorage.

import { safeRead, safeWrite, clearKey } from './localStorageHelpers';
import { getUsers } from './userStorage';

const SESSION_KEY = 'session';

/**
 * Generate a random session token string.
 * @returns {string}
 */
function generateSessionToken() {
  return (
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15) +
    Date.now().toString(36)
  );
}

/**
 * Authenticate a user by username and password (plain-text comparison for demo).
 * On success, creates a session and persists it to localStorage.
 *
 * @param {string} username
 * @param {string} password
 * @returns {{success: boolean, data?: object, error?: string}}
 */
export function loginUser(username, password) {
  if (!username || typeof username !== 'string' || username.trim() === '') {
    return { success: false, error: 'Username is required.' };
  }

  if (!password || typeof password !== 'string' || password.trim() === '') {
    return { success: false, error: 'Password is required.' };
  }

  const users = getUsers();
  const user = users.find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase(),
  );

  if (!user) {
    return { success: false, error: 'Invalid username or password.' };
  }

  // Plain-text password comparison (demo only).
  if (user.password !== password) {
    return { success: false, error: 'Invalid username or password.' };
  }

  // Create session.
  const session = {
    username: user.username,
    role: user.role,
    sessionToken: generateSessionToken(),
  };

  const result = safeWrite(SESSION_KEY, session);
  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true, data: session };
}

/**
 * Log out the current user by removing the session from localStorage.
 */
export function logoutUser() {
  clearKey(SESSION_KEY);
}

/**
 * Return the current session object, or null if no session exists.
 *
 * @returns {{username: string, role: string, sessionToken: string}|null}
 */
export function getSession() {
  return safeRead(SESSION_KEY, null);
}

/**
 * Return true if the current session has the 'admin' role.
 *
 * @returns {boolean}
 */
export function isAdmin() {
  const session = getSession();
  return session !== null && session.role === 'admin';
}

/**
 * Return true if any session exists (any role).
 *
 * @returns {boolean}
 */
export function isUser() {
  return getSession() !== null;
}
