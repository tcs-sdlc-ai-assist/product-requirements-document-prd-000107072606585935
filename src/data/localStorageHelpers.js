// localStorageHelpers.js — Safe localStorage read/write utilities with in-memory fallback.

/** In-memory fallback cache when localStorage is unavailable or writes fail. */
const memoryCache = new Map();

/**
 * Read a JSON value from localStorage by key.
 * Returns the parsed value, or `fallback` (default null) on any error.
 *
 * @param {string} key - localStorage key to read.
 * @param {*} [fallback=null] - Value to return when the key is missing or unparseable.
 * @returns {*} Parsed JSON value or fallback.
 */
export function safeRead(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) {
      return fallback;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error(`[safeRead] Failed to read key "${key}":`, err);
    return fallback;
  }
}

/**
 * Write a JSON-serialisable value to localStorage.
 * Retries up to 3 times on failure; falls back to the in-memory cache.
 *
 * @param {string} key - localStorage key to write.
 * @param {*} value - Value to serialise and store.
 * @returns {{success: boolean, error: string|null}}
 */
export function safeWrite(key, value) {
  const maxRetries = 3;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
      // Also update the in-memory cache so reads stay consistent.
      memoryCache.set(key, value);
      return { success: true, error: null };
    } catch (err) {
      console.error(
        `[safeWrite] Attempt ${attempt}/${maxRetries} failed for key "${key}":`,
        err,
      );
      if (attempt === maxRetries) {
        // Final fallback: store in memory only.
        memoryCache.set(key, value);
        return {
          success: false,
          error: `localStorage write failed after ${maxRetries} attempts; value cached in memory only.`,
        };
      }
    }
  }

  // Should never reach here, but satisfy all code paths.
  return { success: false, error: 'Unexpected safeWrite exit.' };
}

/**
 * Remove a key from both localStorage and the in-memory cache.
 *
 * @param {string} key - Key to remove.
 */
export function clearKey(key) {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.error(`[clearKey] Failed to remove key "${key}" from localStorage:`, err);
  }
  memoryCache.delete(key);
}

/**
 * Expose the in-memory cache for direct reads when localStorage is unavailable.
 * Used internally by other storage modules as a fallback read path.
 *
 * @param {string} key
 * @returns {*|undefined}
 */
export function memoryRead(key) {
  return memoryCache.get(key);
}
