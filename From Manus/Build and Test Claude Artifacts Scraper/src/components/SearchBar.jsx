import { useState } from 'react';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

export function SearchBar({
  onSearch,
  onFilterChange,
  categories = [],
  types = [],
  filters = {}
}) {
  const [searchText, setSearchText] = useState(filters.search || '');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(filters.category || 'all');
  const [selectedType, setSelectedType] = useState(filters.type || 'all');
  const [selectedSort, setSelectedSort] = useState(filters.sortBy || 'recent');

  const handleSearch = (text) => {
    setSearchText(text);
    onSearch(text);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    onFilterChange({ ...filters, category });
  };

  const handleTypeChange = (type) => {
    setSelectedType(type);
    onFilterChange({ ...filters, type });
  };

  const handleSortChange = (sortBy) => {
    setSelectedSort(sortBy);
    onFilterChange({ ...filters, sortBy });
  };

  const clearFilters = () => {
    setSearchText('');
    setSelectedCategory('all');
    setSelectedType('all');
    setSelectedSort('recent');
    onSearch('');
    onFilterChange({ search: '', category: 'all', type: 'all', sortBy: 'recent' });
  };

  const activeFilterCount = [
    searchText && searchText.length > 0,
    selectedCategory !== 'all',
    selectedType !== 'all'
  ].filter(Boolean).length;

  return (
    <div className="search-bar-container">
      {/* Search Input */}
      <div className="search-input-wrapper">
        <Search className="search-icon" size={20} />
        <input
          type="text"
          placeholder="Search artifacts..."
          value={searchText}
          onChange={(e) => handleSearch(e.target.value)}
          className="search-input"
        />
        {searchText && (
          <button
            onClick={() => handleSearch('')}
            className="clear-search-btn"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Filter Toggle Button */}
      <Button
        variant="outline"
        onClick={() => setShowFilters(!showFilters)}
        className="filter-toggle-btn"
      >
        <SlidersHorizontal size={18} />
        Filters
        {activeFilterCount > 0 && (
          <Badge className="filter-count-badge">{activeFilterCount}</Badge>
        )}
      </Button>

      {/* Filters Panel */}
      {showFilters && (
        <div className="filters-panel">
          {/* Category Filter */}
          <div className="filter-group">
            <label className="filter-label">Category</label>
            <div className="filter-options">
              <button
                className={`filter-option ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                All
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  className={`filter-option ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Type Filter */}
          <div className="filter-group">
            <label className="filter-label">Type</label>
            <div className="filter-options">
              <button
                className={`filter-option ${selectedType === 'all' ? 'active' : ''}`}
                onClick={() => handleTypeChange('all')}
              >
                All
              </button>
              {types.map(type => (
                <button
                  key={type}
                  className={`filter-option ${selectedType === type ? 'active' : ''}`}
                  onClick={() => handleTypeChange(type)}
                >
                  {type.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div className="filter-group">
            <label className="filter-label">Sort By</label>
            <div className="filter-options">
              {[
                { value: 'recent', label: 'Most Recent' },
                { value: 'oldest', label: 'Oldest' },
                { value: 'popular', label: 'Most Popular' },
                { value: 'comments', label: 'Most Comments' },
                { value: 'title', label: 'Title' }
              ].map(option => (
                <button
                  key={option.value}
                  className={`filter-option ${selectedSort === option.value ? 'active' : ''}`}
                  onClick={() => handleSortChange(option.value)}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          {activeFilterCount > 0 && (
            <Button
              variant="outline"
              onClick={clearFilters}
              className="clear-filters-btn"
            >
              <X size={16} />
              Clear All Filters
            </Button>
          )}
        </div>
      )}

      <style>{`
        .search-bar-container {
          position: sticky;
          top: 60px;
          z-index: 40;
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(10px);
          padding: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .search-input-wrapper {
          position: relative;
          display: flex;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .search-icon {
          position: absolute;
          left: 12px;
          color: rgba(255, 255, 255, 0.5);
        }

        .search-input {
          width: 100%;
          padding: 12px 40px 12px 45px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 12px;
          color: white;
          font-size: 16px;
          transition: all 0.2s;
        }

        .search-input:focus {
          outline: none;
          background: rgba(255, 255, 255, 0.15);
          border-color: rgba(102, 126, 234, 0.5);
        }

        .search-input::placeholder {
          color: rgba(255, 255, 255, 0.4);
        }

        .clear-search-btn {
          position: absolute;
          right: 12px;
          background: rgba(255, 255, 255, 0.2);
          border: none;
          border-radius: 50%;
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: white;
          transition: all 0.2s;
        }

        .clear-search-btn:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        .filter-toggle-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          width: 100%;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: white;
        }

        .filter-toggle-btn:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .filter-count-badge {
          margin-left: auto;
          background: #667eea;
          color: white;
        }

        .filters-panel {
          margin-top: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .filter-group {
          margin-bottom: 1.5rem;
        }

        .filter-group:last-child {
          margin-bottom: 0;
        }

        .filter-label {
          display: block;
          color: rgba(255, 255, 255, 0.7);
          font-size: 14px;
          font-weight: 500;
          margin-bottom: 0.5rem;
        }

        .filter-options {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .filter-option {
          padding: 6px 12px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          color: white;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-option:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .filter-option.active {
          background: #667eea;
          border-color: #667eea;
        }

        .clear-filters-btn {
          width: 100%;
          margin-top: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        @media (max-width: 768px) {
          .filter-options {
            max-height: 150px;
            overflow-y: auto;
          }
        }
      `}</style>
    </div>
  );
}
