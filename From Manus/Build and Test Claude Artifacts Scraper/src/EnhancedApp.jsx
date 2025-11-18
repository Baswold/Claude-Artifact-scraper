import { useState, useEffect, useRef } from 'react';
import {
  Heart, MessageCircle, Share, MoreHorizontal, User, ExternalLink,
  Moon, Sun, Code, Grid3x3, Layers, Bookmark,
  ChevronUp, ChevronDown, Info
} from 'lucide-react';
import { Button } from '@/components/ui/button.jsx';
import { Card } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { SearchBar } from '@/components/SearchBar.jsx';
import { CodeViewer } from '@/components/CodeViewer.jsx';
import { preferences } from '@/utils/storage.js';
import { filterArtifacts, getUniqueCategories, getUniqueTypes, getArtifactStats } from '@/utils/filters.js';
import './App.css';

function ArtifactCard({ artifact, isActive, onLike, onComment, onShare, onBookmark, theme }) {
  const [showCode, setShowCode] = useState(false);
  const cardRef = useRef(null);

  const handleLike = () => {
    onLike(artifact.id);
  };

  const handleComment = () => {
    onComment(artifact.id);
  };

  const handleShare = () => {
    onShare(artifact.id);
  };

  const handleBookmark = () => {
    onBookmark(artifact.id);
  };

  const openArtifact = () => {
    window.open(artifact.url, '_blank');
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'react': return 'bg-blue-500';
      case 'html': return 'bg-orange-500';
      case 'svg': return 'bg-purple-500';
      case 'mermaid': return 'bg-green-500';
      case 'javascript': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getCategoryIcon = (category) => {
    const icons = {
      visualization: '📊',
      game: '🎮',
      tool: '🛠️',
      art: '🎨',
      education: '📚',
      productivity: '⚡'
    };
    return icons[category] || '📦';
  };

  return (
    <div
      ref={cardRef}
      className={`artifact-card ${isActive ? 'active' : ''}`}
    >
      {/* Background gradient */}
      <div className="card-background" />

      {/* Artifact preview */}
      <div className="artifact-preview">
        <div className="preview-content">
          <div className="preview-icon">
            {getCategoryIcon(artifact.category)}
          </div>

          {/* Content overlay */}
          <div className="content-overlay">
            <div className="artifact-info">
              <div className="info-header">
                <Badge className={`${getTypeColor(artifact.type)} text-white border-0`}>
                  {artifact.type.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="category-badge">
                  {getCategoryIcon(artifact.category)} {artifact.category}
                </Badge>
              </div>

              <h3 className="artifact-title">{artifact.title}</h3>
              <p className="artifact-description">{artifact.description}</p>

              {/* Tags */}
              {artifact.tags && artifact.tags.length > 0 && (
                <div className="artifact-tags">
                  {artifact.tags.slice(0, 4).map(tag => (
                    <span key={tag} className="tag">#{tag}</span>
                  ))}
                </div>
              )}

              {/* Action buttons */}
              <div className="action-buttons">
                <Button
                  onClick={openArtifact}
                  className="primary-action-btn"
                  variant="default"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Artifact
                </Button>

                <Button
                  onClick={() => setShowCode(!showCode)}
                  variant="outline"
                  className="secondary-action-btn"
                >
                  <Code className="w-4 h-4 mr-2" />
                  {showCode ? 'Hide' : 'Show'} Code
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Code Viewer */}
        {showCode && artifact.rawCode && (
          <div className="code-viewer-container">
            <CodeViewer
              code={artifact.rawCode}
              language={artifact.language}
              title={artifact.title}
            />
          </div>
        )}
      </div>

      {/* Right sidebar with actions */}
      <div className="sidebar-actions">
        {/* Profile */}
        <div className="action-item profile-action">
          <div className="profile-avatar">
            <User className="w-5 h-5" />
          </div>
          <span className="action-label">{artifact.author}</span>
        </div>

        {/* Like */}
        <div className="action-item">
          <Button
            size="lg"
            variant="ghost"
            className={`action-button ${artifact.isLiked ? 'liked' : ''}`}
            onClick={handleLike}
          >
            <Heart className={`w-6 h-6 ${artifact.isLiked ? 'fill-current' : ''}`} />
          </Button>
          <span className="action-count">{artifact.likes}</span>
        </div>

        {/* Comment */}
        <div className="action-item">
          <Button
            size="lg"
            variant="ghost"
            className="action-button"
            onClick={handleComment}
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
          <span className="action-count">{artifact.comments}</span>
        </div>

        {/* Bookmark */}
        <div className="action-item">
          <Button
            size="lg"
            variant="ghost"
            className={`action-button ${artifact.isBookmarked ? 'bookmarked' : ''}`}
            onClick={handleBookmark}
          >
            <Bookmark className={`w-6 h-6 ${artifact.isBookmarked ? 'fill-current' : ''}`} />
          </Button>
        </div>

        {/* Share */}
        <div className="action-item">
          <Button
            size="lg"
            variant="ghost"
            className="action-button"
            onClick={handleShare}
          >
            <Share className="w-6 h-6" />
          </Button>
        </div>
      </div>

      {/* Bottom info */}
      <div className="bottom-info">
        <div className="info-content">
          <div className="author-info">
            <span className="author-name">@{artifact.author}</span>
            <span className="separator">•</span>
            <span className="created-date">
              {new Date(artifact.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EnhancedApp() {
  const [allArtifacts, setAllArtifacts] = useState([]);
  const [filteredArtifacts, setFilteredArtifacts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState(preferences.getTheme());
  const [layout, setLayout] = useState(preferences.getLayout());
  const [filters, setFilters] = useState(preferences.getFilters());
  const [stats, setStats] = useState(null);
  const containerRef = useRef(null);

  // Load artifacts on mount
  useEffect(() => {
    loadArtifacts();
  }, []);

  // Apply filters when they change
  useEffect(() => {
    if (allArtifacts.length > 0) {
      const filtered = filterArtifacts(allArtifacts, filters);
      setFilteredArtifacts(filtered);

      // Reset to first artifact if current index is out of bounds
      if (currentIndex >= filtered.length) {
        setCurrentIndex(0);
      }
    }
  }, [filters, allArtifacts]);

  // Update stats when artifacts change
  useEffect(() => {
    if (allArtifacts.length > 0) {
      setStats(getArtifactStats(allArtifacts));
    }
  }, [allArtifacts]);

  // Save last viewed index
  useEffect(() => {
    preferences.setLastViewed(currentIndex);
  }, [currentIndex]);

  const loadArtifacts = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/feed_data.json');
      if (response.ok) {
        const data = await response.json();
        if (data && data.length > 0) {
          // Merge with saved preferences
          const enrichedData = data.map(artifact => ({
            ...artifact,
            isLiked: preferences.isLiked(artifact.id),
            isBookmarked: preferences.isBookmarked(artifact.id)
          }));

          setAllArtifacts(enrichedData);
          setFilteredArtifacts(enrichedData);

          // Restore last viewed index
          const lastViewed = preferences.getLastViewed();
          if (lastViewed < enrichedData.length) {
            setCurrentIndex(lastViewed);
          }
        }
      }
    } catch (error) {
      console.error('Error loading artifacts:', error);
    }
    setIsLoading(false);
  };

  // Handle scroll navigation
  useEffect(() => {
    const handleScroll = (e) => {
      e.preventDefault();
      if (e.deltaY > 0 && currentIndex < filteredArtifacts.length - 1) {
        setCurrentIndex(prev => prev + 1);
      } else if (e.deltaY < 0 && currentIndex > 0) {
        setCurrentIndex(prev => prev - 1);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleScroll, { passive: false });
      return () => container.removeEventListener('wheel', handleScroll);
    }
  }, [currentIndex, filteredArtifacts.length]);

  // Handle touch gestures
  useEffect(() => {
    let startY = 0;

    const handleTouchStart = (e) => {
      startY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      const endY = e.changedTouches[0].clientY;
      const diff = startY - endY;

      if (Math.abs(diff) > 50) {
        if (diff > 0 && currentIndex < filteredArtifacts.length - 1) {
          setCurrentIndex(prev => prev + 1);
        } else if (diff < 0 && currentIndex > 0) {
          setCurrentIndex(prev => prev - 1);
        }
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('touchstart', handleTouchStart);
      container.addEventListener('touchend', handleTouchEnd);
      return () => {
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [currentIndex, filteredArtifacts.length]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      switch (e.key) {
        case 'ArrowDown':
        case 'j':
          if (currentIndex < filteredArtifacts.length - 1) {
            setCurrentIndex(prev => prev + 1);
          }
          break;
        case 'ArrowUp':
        case 'k':
          if (currentIndex > 0) {
            setCurrentIndex(prev => prev - 1);
          }
          break;
        case 'l':
          if (filteredArtifacts[currentIndex]) {
            handleLike(filteredArtifacts[currentIndex].id);
          }
          break;
        case 'b':
          if (filteredArtifacts[currentIndex]) {
            handleBookmark(filteredArtifacts[currentIndex].id);
          }
          break;
        case 't':
          toggleTheme();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [currentIndex, filteredArtifacts]);

  const handleLike = (artifactId) => {
    const isLiked = preferences.toggleLike(artifactId);

    setAllArtifacts(prev => prev.map(artifact =>
      artifact.id === artifactId
        ? {
            ...artifact,
            isLiked,
            likes: isLiked ? artifact.likes + 1 : artifact.likes - 1
          }
        : artifact
    ));

    setFilteredArtifacts(prev => prev.map(artifact =>
      artifact.id === artifactId
        ? {
            ...artifact,
            isLiked,
            likes: isLiked ? artifact.likes + 1 : artifact.likes - 1
          }
        : artifact
    ));
  };

  const handleComment = (artifactId) => {
    console.log('Comment on artifact:', artifactId);
    // In a real app, this would open a comment modal
  };

  const handleShare = (artifactId) => {
    const artifact = filteredArtifacts.find(a => a.id === artifactId);
    if (artifact && navigator.share) {
      navigator.share({
        title: artifact.title,
        text: artifact.description,
        url: artifact.url
      }).catch(console.error);
    } else if (artifact) {
      navigator.clipboard.writeText(artifact.url);
      // Could show a toast notification here
    }
  };

  const handleBookmark = (artifactId) => {
    const isBookmarked = preferences.toggleBookmark(artifactId);

    setAllArtifacts(prev => prev.map(artifact =>
      artifact.id === artifactId
        ? { ...artifact, isBookmarked }
        : artifact
    ));

    setFilteredArtifacts(prev => prev.map(artifact =>
      artifact.id === artifactId
        ? { ...artifact, isBookmarked }
        : artifact
    ));
  };

  const handleSearch = (searchText) => {
    const newFilters = { ...filters, search: searchText };
    setFilters(newFilters);
    preferences.setFilters(newFilters);
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    preferences.setFilters(newFilters);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    preferences.setTheme(newTheme);
  };

  const navigateNext = () => {
    if (currentIndex < filteredArtifacts.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const navigatePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  if (isLoading) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="loading-spinner" />
          <div className="loading-text">Loading amazing artifacts...</div>
        </div>
      </div>
    );
  }

  if (filteredArtifacts.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-content">
          <Info size={48} />
          <h2>No artifacts found</h2>
          <p>Try adjusting your search or filters</p>
          <Button onClick={() => setFilters({ search: '', category: 'all', type: 'all', sortBy: 'recent' })}>
            Clear Filters
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={`app-container ${theme}`} data-theme={theme}>
      {/* Header */}
      <div className="app-header">
        <div className="header-content">
          <div className="header-left">
            <Layers className="header-icon" />
            <h1 className="header-title">Claude Artifacts</h1>
          </div>

          <div className="header-right">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleTheme}
              className="theme-toggle"
              title="Toggle theme (t)"
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
          </div>
        </div>

        {stats && (
          <div className="stats-bar">
            <span>{stats.total} artifacts</span>
            <span>•</span>
            <span>{stats.totalLikes.toLocaleString()} likes</span>
            <span>•</span>
            <span>{filteredArtifacts.length} showing</span>
          </div>
        )}
      </div>

      {/* Search Bar */}
      <SearchBar
        onSearch={handleSearch}
        onFilterChange={handleFilterChange}
        categories={getUniqueCategories(allArtifacts)}
        types={getUniqueTypes(allArtifacts)}
        filters={filters}
      />

      {/* Main Content */}
      <div
        ref={containerRef}
        className="artifacts-container"
        style={{
          transform: `translateY(-${currentIndex * 100}vh)`,
          transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      >
        {filteredArtifacts.map((artifact, index) => (
          <ArtifactCard
            key={artifact.id}
            artifact={artifact}
            isActive={index === currentIndex}
            onLike={handleLike}
            onComment={handleComment}
            onShare={handleShare}
            onBookmark={handleBookmark}
            theme={theme}
          />
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="nav-controls">
        <Button
          variant="ghost"
          size="sm"
          onClick={navigatePrev}
          disabled={currentIndex === 0}
          className="nav-button"
        >
          <ChevronUp size={20} />
        </Button>
        <span className="nav-indicator">
          {currentIndex + 1} / {filteredArtifacts.length}
        </span>
        <Button
          variant="ghost"
          size="sm"
          onClick={navigateNext}
          disabled={currentIndex === filteredArtifacts.length - 1}
          className="nav-button"
        >
          <ChevronDown size={20} />
        </Button>
      </div>

      {/* Navigation Dots */}
      {filteredArtifacts.length <= 20 && (
        <div className="nav-dots">
          {filteredArtifacts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`nav-dot ${index === currentIndex ? 'active' : ''}`}
              title={filteredArtifacts[index]?.title}
            />
          ))}
        </div>
      )}

      {/* Keyboard Shortcuts Help */}
      <div className="shortcuts-hint">
        <kbd>↑↓</kbd> or <kbd>j/k</kbd> Navigate • <kbd>l</kbd> Like • <kbd>b</kbd> Bookmark • <kbd>t</kbd> Theme
      </div>
    </div>
  );
}

export default EnhancedApp;
