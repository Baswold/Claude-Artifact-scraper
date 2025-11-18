/**
 * Simple Express API Server for Claude Artifacts
 * Serves artifact data with CORS support and filtering
 */

const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('dist')); // Serve built React app
app.use('/screenshots', express.static('screenshots')); // Serve screenshots

// In-memory cache
let artifactsCache = null;
let cacheTimestamp = null;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

/**
 * Load artifacts from file with caching
 */
async function loadArtifacts() {
  const now = Date.now();

  // Return cache if valid
  if (artifactsCache && cacheTimestamp && (now - cacheTimestamp < CACHE_TTL)) {
    return artifactsCache;
  }

  try {
    const data = await fs.readFile('feed_data.json', 'utf8');
    artifactsCache = JSON.parse(data);
    cacheTimestamp = now;
    return artifactsCache;
  } catch (error) {
    console.error('Error loading artifacts:', error);
    return [];
  }
}

/**
 * Filter artifacts based on query parameters
 */
function filterArtifacts(artifacts, query) {
  let filtered = [...artifacts];

  // Search filter
  if (query.search) {
    const searchLower = query.search.toLowerCase();
    filtered = filtered.filter(artifact =>
      artifact.title.toLowerCase().includes(searchLower) ||
      artifact.description.toLowerCase().includes(searchLower) ||
      artifact.author.toLowerCase().includes(searchLower) ||
      (artifact.tags && artifact.tags.some(tag => tag.toLowerCase().includes(searchLower)))
    );
  }

  // Category filter
  if (query.category && query.category !== 'all') {
    filtered = filtered.filter(artifact => artifact.category === query.category);
  }

  // Type filter
  if (query.type && query.type !== 'all') {
    filtered = filtered.filter(artifact => artifact.type === query.type);
  }

  // Sort
  if (query.sortBy) {
    switch (query.sortBy) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;
      case 'popular':
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case 'comments':
        filtered.sort((a, b) => b.comments - a.comments);
        break;
      case 'title':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
  }

  // Pagination
  if (query.limit) {
    const limit = parseInt(query.limit);
    const offset = parseInt(query.offset) || 0;
    filtered = filtered.slice(offset, offset + limit);
  }

  return filtered;
}

/**
 * API Routes
 */

// Get all artifacts with optional filtering
app.get('/api/artifacts', async (req, res) => {
  try {
    const artifacts = await loadArtifacts();
    const filtered = filterArtifacts(artifacts, req.query);

    res.json({
      success: true,
      total: artifacts.length,
      filtered: filtered.length,
      artifacts: filtered
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get single artifact by ID
app.get('/api/artifacts/:id', async (req, res) => {
  try {
    const artifacts = await loadArtifacts();
    const artifact = artifacts.find(a => a.id === parseInt(req.params.id));

    if (artifact) {
      res.json({
        success: true,
        artifact
      });
    } else {
      res.status(404).json({
        success: false,
        error: 'Artifact not found'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get artifact statistics
app.get('/api/stats', async (req, res) => {
  try {
    const artifacts = await loadArtifacts();

    // Calculate stats
    const categories = new Set();
    const types = new Set();
    const tags = new Set();
    let totalLikes = 0;
    let totalComments = 0;

    artifacts.forEach(artifact => {
      if (artifact.category) categories.add(artifact.category);
      if (artifact.type) types.add(artifact.type);
      if (artifact.tags) artifact.tags.forEach(tag => tags.add(tag));
      totalLikes += artifact.likes || 0;
      totalComments += artifact.comments || 0;
    });

    const mostPopular = [...artifacts].sort((a, b) => b.likes - a.likes)[0];
    const mostRecent = [...artifacts].sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    )[0];

    res.json({
      success: true,
      stats: {
        total: artifacts.length,
        categories: Array.from(categories),
        types: Array.from(types),
        tags: Array.from(tags),
        totalLikes,
        totalComments,
        avgLikes: Math.round(totalLikes / artifacts.length),
        avgComments: Math.round(totalComments / artifacts.length),
        mostPopular: {
          id: mostPopular.id,
          title: mostPopular.title,
          likes: mostPopular.likes
        },
        mostRecent: {
          id: mostRecent.id,
          title: mostRecent.title,
          createdAt: mostRecent.createdAt
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get unique categories
app.get('/api/categories', async (req, res) => {
  try {
    const artifacts = await loadArtifacts();
    const categories = new Set();
    artifacts.forEach(artifact => {
      if (artifact.category) categories.add(artifact.category);
    });

    res.json({
      success: true,
      categories: Array.from(categories).sort()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Get unique types
app.get('/api/types', async (req, res) => {
  try {
    const artifacts = await loadArtifacts();
    const types = new Set();
    artifacts.forEach(artifact => {
      if (artifact.type) types.add(artifact.type);
    });

    res.json({
      success: true,
      types: Array.from(types).sort()
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Search artifacts
app.get('/api/search', async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) {
      return res.status(400).json({
        success: false,
        error: 'Search query required'
      });
    }

    const artifacts = await loadArtifacts();
    const searchLower = query.toLowerCase();

    const results = artifacts.filter(artifact =>
      artifact.title.toLowerCase().includes(searchLower) ||
      artifact.description.toLowerCase().includes(searchLower) ||
      artifact.author.toLowerCase().includes(searchLower) ||
      (artifact.tags && artifact.tags.some(tag => tag.toLowerCase().includes(searchLower)))
    );

    res.json({
      success: true,
      query,
      count: results.length,
      artifacts: results
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Reload artifacts (clear cache)
app.post('/api/reload', async (req, res) => {
  try {
    artifactsCache = null;
    cacheTimestamp = null;
    const artifacts = await loadArtifacts();

    res.json({
      success: true,
      message: 'Artifacts reloaded',
      count: artifacts.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString(),
    cache: {
      loaded: artifactsCache !== null,
      count: artifactsCache ? artifactsCache.length : 0,
      age: cacheTimestamp ? Date.now() - cacheTimestamp : null
    }
  });
});

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: err.message
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════════════╗
║   Claude Artifacts API Server                ║
╠══════════════════════════════════════════════╣
║   Server running on: http://localhost:${PORT}   ║
║                                              ║
║   API Endpoints:                             ║
║   GET  /api/artifacts      - All artifacts   ║
║   GET  /api/artifacts/:id  - Single artifact ║
║   GET  /api/stats          - Statistics      ║
║   GET  /api/categories     - Categories      ║
║   GET  /api/types          - Types           ║
║   GET  /api/search?q=...   - Search          ║
║   POST /api/reload         - Reload data     ║
║   GET  /api/health         - Health check    ║
║                                              ║
║   React App: http://localhost:${PORT}           ║
╚══════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, closing server...');
  process.exit(0);
});

module.exports = app;
