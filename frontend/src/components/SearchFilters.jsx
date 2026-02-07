import React from 'react';
import { Search, Filter, X } from 'lucide-react';

function SearchFilters({ filters, setFilters, onSearch, onClear }) {
  
  const handleInputChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <div className="filter-sidebar">
      <div className="sidebar-header">
        <h2><Filter size={20} /> Filters</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="sidebar-form">
        <div className="form-group">
          <label>Keywords</label>
          <div className="input-with-icon">
            <Search size={16} />
            <input
              type="text"
              placeholder="Recipe title..."
              value={filters.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Cuisine</label>
          <input
            type="text"
            placeholder="e.g. Italian, Mexican"
            value={filters.cuisine}
            onChange={(e) => handleInputChange('cuisine', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Rating</label>
          <select 
            value={filters.rating} 
            onChange={(e) => handleInputChange('rating', e.target.value)}
          >
            <option value="">Any Rating</option>
            <option value=">=4.5">4.5+ Stars</option>
            <option value=">=4.0">4.0+ Stars</option>
            <option value=">=3.0">3.0+ Stars</option>
          </select>
        </div>

        <div className="form-group">
          <label>Time (Minutes)</label>
          <input
            type="text"
            placeholder="e.g. <=30"
            value={filters.total_time}
            onChange={(e) => handleInputChange('total_time', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Calories</label>
          <input
            type="text"
            placeholder="e.g. <500"
            value={filters.calories}
            onChange={(e) => handleInputChange('calories', e.target.value)}
          />
        </div>

        <div className="sidebar-actions">
          <button type="submit" className="btn-primary full-width">
            Apply Filters
          </button>
          <button type="button" onClick={onClear} className="btn-ghost full-width">
            <X size={16} /> Clear All
          </button>
        </div>
      </form>
    </div>
  );
}

export default SearchFilters;