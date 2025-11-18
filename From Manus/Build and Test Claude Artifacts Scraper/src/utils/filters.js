/**
 * Filtering and search utilities for artifacts
 */

export function filterArtifacts(artifacts, filters) {
  let filtered = [...artifacts];

  // Search filter
  if (filters.search && filters.search.trim()) {
    const searchLower = filters.search.toLowerCase().trim();
    filtered = filtered.filter(artifact =>
      artifact.title.toLowerCase().includes(searchLower) ||
      artifact.description.toLowerCase().includes(searchLower) ||
      artifact.author.toLowerCase().includes(searchLower) ||
      (artifact.tags && artifact.tags.some(tag => tag.toLowerCase().includes(searchLower)))
    );
  }

  // Category filter
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(artifact =>
      artifact.category === filters.category
    );
  }

  // Type filter
  if (filters.type && filters.type !== 'all') {
    filtered = filtered.filter(artifact =>
      artifact.type === filters.type
    );
  }

  // Sort
  if (filters.sortBy) {
    filtered = sortArtifacts(filtered, filters.sortBy);
  }

  return filtered;
}

export function sortArtifacts(artifacts, sortBy) {
  const sorted = [...artifacts];

  switch (sortBy) {
    case 'recent':
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case 'oldest':
      sorted.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      break;
    case 'popular':
      sorted.sort((a, b) => b.likes - a.likes);
      break;
    case 'comments':
      sorted.sort((a, b) => b.comments - a.comments);
      break;
    case 'title':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      break;
  }

  return sorted;
}

export function getUniqueCategories(artifacts) {
  const categories = new Set();
  artifacts.forEach(artifact => {
    if (artifact.category) {
      categories.add(artifact.category);
    }
  });
  return Array.from(categories).sort();
}

export function getUniqueTypes(artifacts) {
  const types = new Set();
  artifacts.forEach(artifact => {
    if (artifact.type) {
      types.add(artifact.type);
    }
  });
  return Array.from(types).sort();
}

export function getUniqueTags(artifacts) {
  const tags = new Set();
  artifacts.forEach(artifact => {
    if (artifact.tags && Array.isArray(artifact.tags)) {
      artifact.tags.forEach(tag => tags.add(tag));
    }
  });
  return Array.from(tags).sort();
}

export function getArtifactStats(artifacts) {
  return {
    total: artifacts.length,
    totalLikes: artifacts.reduce((sum, a) => sum + (a.likes || 0), 0),
    totalComments: artifacts.reduce((sum, a) => sum + (a.comments || 0), 0),
    categories: getUniqueCategories(artifacts).length,
    types: getUniqueTypes(artifacts).length,
    avgLikes: Math.round(artifacts.reduce((sum, a) => sum + (a.likes || 0), 0) / artifacts.length),
    mostPopular: [...artifacts].sort((a, b) => b.likes - a.likes)[0],
    mostRecent: [...artifacts].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0]
  };
}
