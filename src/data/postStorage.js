// postStorage.js — Post CRUD backed by localStorage.

import { safeRead, safeWrite } from './localStorageHelpers';
import { getUsers } from './userStorage';

const POSTS_KEY = 'posts';

/**
 * Generate a simple UUID-like identifier.
 * @returns {string}
 */
function generateId() {
  return (
    Date.now().toString(36) +
    '-' +
    Math.random().toString(36).substring(2, 10) +
    '-' +
    Math.random().toString(36).substring(2, 6)
  );
}

/**
 * Return all posts from localStorage.
 *
 * @returns {Array<{id: string, title: string, content: string, author: string, createdAt: string, updatedAt?: string}>}
 */
export function getPosts() {
  const posts = safeRead(POSTS_KEY, null);
  return Array.isArray(posts) ? posts : [];
}

/**
 * Return posts authored by a specific user.
 *
 * @param {string} username
 * @returns {Array}
 */
export function getUserPosts(username) {
  if (!username) return [];
  const posts = getPosts();
  return posts.filter(
    (p) => p.author && p.author.toLowerCase() === username.toLowerCase(),
  );
}

/**
 * Create a new post.
 *
 * @param {{title: string, content: string, author: string}} param0
 * @returns {{success: boolean, data?: object, error?: string}}
 */
export function createPost({ title, content, author }) {
  // --- validation ---
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return { success: false, error: 'Title is required and must be non-empty.' };
  }

  if (!content || typeof content !== 'string' || content.trim() === '') {
    return { success: false, error: 'Content is required and must be non-empty.' };
  }

  if (!author || typeof author !== 'string' || author.trim() === '') {
    return { success: false, error: 'Author is required and must be non-empty.' };
  }

  // Verify the author exists in the user store.
  const users = getUsers();
  const authorExists = users.some(
    (u) => u.username.toLowerCase() === author.trim().toLowerCase(),
  );
  if (!authorExists) {
    return { success: false, error: `Author "${author}" does not exist.` };
  }

  // --- persist ---
  const posts = getPosts();
  const newPost = {
    id: generateId(),
    title: title.trim(),
    content: content.trim(),
    author: author.trim(),
    createdAt: new Date().toISOString(),
  };

  posts.push(newPost);
  const result = safeWrite(POSTS_KEY, posts);
  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true, data: newPost };
}

/**
 * Update an existing post.
 * Only the post author or an admin may update.
 *
 * @param {string} postId
 * @param {{title: string, content: string}} param1
 * @param {string} currentUser - Username of the currently logged-in user.
 * @returns {{success: boolean, data?: object, error?: string}}
 */
export function updatePost(postId, { title, content }, currentUser) {
  if (!postId) {
    return { success: false, error: 'Post ID is required.' };
  }

  if (!currentUser) {
    return { success: false, error: 'Current user is required for permission check.' };
  }

  const posts = getPosts();
  const index = posts.findIndex((p) => p.id === postId);

  if (index === -1) {
    return { success: false, error: `Post with id "${postId}" not found.` };
  }

  const post = posts[index];

  // Permission check: must be the author or an admin.
  const users = getUsers();
  const currentUserObj = users.find(
    (u) => u.username.toLowerCase() === currentUser.toLowerCase(),
  );
  const isAdmin = currentUserObj && currentUserObj.role === 'admin';
  const isAuthor =
    post.author.toLowerCase() === currentUser.toLowerCase();

  if (!isAdmin && !isAuthor) {
    return {
      success: false,
      error: 'You do not have permission to update this post.',
    };
  }

  // --- apply updates ---
  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim() === '') {
      return { success: false, error: 'Title must be a non-empty string.' };
    }
    post.title = title.trim();
  }

  if (content !== undefined) {
    if (typeof content !== 'string' || content.trim() === '') {
      return { success: false, error: 'Content must be a non-empty string.' };
    }
    post.content = content.trim();
  }

  post.updatedAt = new Date().toISOString();
  posts[index] = post;

  const result = safeWrite(POSTS_KEY, posts);
  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true, data: post };
}

/**
 * Delete a post by id.
 * Only the post author or an admin may delete.
 *
 * @param {string} postId
 * @param {string} currentUser - Username of the currently logged-in user.
 * @returns {{success: boolean, error?: string}}
 */
export function deletePost(postId, currentUser) {
  if (!postId) {
    return { success: false, error: 'Post ID is required.' };
  }

  if (!currentUser) {
    return { success: false, error: 'Current user is required for permission check.' };
  }

  const posts = getPosts();
  const index = posts.findIndex((p) => p.id === postId);

  if (index === -1) {
    return { success: false, error: `Post with id "${postId}" not found.` };
  }

  const post = posts[index];

  // Permission check.
  const users = getUsers();
  const currentUserObj = users.find(
    (u) => u.username.toLowerCase() === currentUser.toLowerCase(),
  );
  const isAdmin = currentUserObj && currentUserObj.role === 'admin';
  const isAuthor =
    post.author.toLowerCase() === currentUser.toLowerCase();

  if (!isAdmin && !isAuthor) {
    return {
      success: false,
      error: 'You do not have permission to delete this post.',
    };
  }

  posts.splice(index, 1);
  const result = safeWrite(POSTS_KEY, posts);
  if (!result.success) {
    return { success: false, error: result.error };
  }

  return { success: true };
}
