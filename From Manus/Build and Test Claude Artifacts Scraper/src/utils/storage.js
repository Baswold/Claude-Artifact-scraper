/**
 * LocalStorage utilities for persisting user preferences
 */

export const storage = {
  // Get item from localStorage
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  // Set item in localStorage
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },

  // Remove item from localStorage
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },

  // Clear all items
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },

  // Check if key exists
  has(key) {
    return localStorage.getItem(key) !== null;
  }
};

// Preferences keys
export const STORAGE_KEYS = {
  THEME: 'claude_artifacts_theme',
  LIKED_ARTIFACTS: 'claude_artifacts_liked',
  BOOKMARKED_ARTIFACTS: 'claude_artifacts_bookmarked',
  FILTERS: 'claude_artifacts_filters',
  LAYOUT: 'claude_artifacts_layout',
  LAST_VIEWED: 'claude_artifacts_last_viewed'
};

// Helper functions for common operations
export const preferences = {
  // Theme
  getTheme() {
    return storage.get(STORAGE_KEYS.THEME, 'dark');
  },
  setTheme(theme) {
    storage.set(STORAGE_KEYS.THEME, theme);
  },

  // Liked artifacts
  getLikedArtifacts() {
    return storage.get(STORAGE_KEYS.LIKED_ARTIFACTS, []);
  },
  toggleLike(artifactId) {
    const liked = this.getLikedArtifacts();
    const index = liked.indexOf(artifactId);

    if (index > -1) {
      liked.splice(index, 1);
    } else {
      liked.push(artifactId);
    }

    storage.set(STORAGE_KEYS.LIKED_ARTIFACTS, liked);
    return index === -1; // Return true if liked, false if unliked
  },
  isLiked(artifactId) {
    return this.getLikedArtifacts().includes(artifactId);
  },

  // Bookmarked artifacts
  getBookmarkedArtifacts() {
    return storage.get(STORAGE_KEYS.BOOKMARKED_ARTIFACTS, []);
  },
  toggleBookmark(artifactId) {
    const bookmarked = this.getBookmarkedArtifacts();
    const index = bookmarked.indexOf(artifactId);

    if (index > -1) {
      bookmarked.splice(index, 1);
    } else {
      bookmarked.push(artifactId);
    }

    storage.set(STORAGE_KEYS.BOOKMARKED_ARTIFACTS, bookmarked);
    return index === -1;
  },
  isBookmarked(artifactId) {
    return this.getBookmarkedArtifacts().includes(artifactId);
  },

  // Filters
  getFilters() {
    return storage.get(STORAGE_KEYS.FILTERS, {
      search: '',
      category: 'all',
      type: 'all',
      sortBy: 'recent'
    });
  },
  setFilters(filters) {
    storage.set(STORAGE_KEYS.FILTERS, filters);
  },

  // Layout
  getLayout() {
    return storage.get(STORAGE_KEYS.LAYOUT, 'tiktok'); // tiktok or grid
  },
  setLayout(layout) {
    storage.set(STORAGE_KEYS.LAYOUT, layout);
  },

  // Last viewed
  getLastViewed() {
    return storage.get(STORAGE_KEYS.LAST_VIEWED, 0);
  },
  setLastViewed(index) {
    storage.set(STORAGE_KEYS.LAST_VIEWED, index);
  }
};
