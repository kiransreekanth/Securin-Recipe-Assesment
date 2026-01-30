
 //SearchFilters Component
 //Provides input fields for filtering/searching recipes
 //Calls the /api/recipes/search endpoint when Search button is clicked


import React from 'react';

function SearchFilters({ filters, setFilters, onSearch, onClear, isSearchMode }) {
  
  // Handle input changes
  // Updates the filters state when user types in any input field
  const handleInputChange = (field, value) => {
    setFilters(prev => ({
      ...prev,  // Keep all other filters unchanged
      [field]: value  // Update only the changed field
    }));
  };

  // Handle search button click
  const handleSearch = (e) => {
    e.preventDefault();  // Prevent form submission (page reload)
    onSearch();
  };

  // Handle clear button click
  const handleClear = () => {
    onClear();
  };

  return (
    <div className="search-filters">
      <h2> Search & Filter Recipes</h2>
      
      <form onSubmit={handleSearch} className="filters-form">
        
        {/* Row 1: Title and Cuisine */}
        <div className="filter-row">
          
          {/* Title Filter */}
          <div className="filter-field">
            <label htmlFor="title">Recipe Title</label>
            <input
              id="title"
              type="text"
              placeholder="e.g., Chicken, Pizza..."
              value={filters.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
            />
            <small>Search by recipe name (partial match)</small>
          </div>

          {/* Cuisine Filter */}
          <div className="filter-field">
            <label htmlFor="cuisine">Cuisine</label>
            <input
              id="cuisine"
              type="text"
              placeholder="e.g., Italian, Mexican..."
              value={filters.cuisine}
              onChange={(e) => handleInputChange('cuisine', e.target.value)}
            />
            <small>Filter by cuisine type (exact match)</small>
          </div>
        </div>

        {/* Row 2: Rating, Time, and Calories */}
        <div className="filter-row">
          
          {/* Rating Filter */}
          <div className="filter-field">
            <label htmlFor="rating">Rating</label>
            <input
              id="rating"
              type="text"
              placeholder="e.g., >=4.5, <=3.0"
              value={filters.rating}
              onChange={(e) => handleInputChange('rating', e.target.value)}
            />
            <small>Use: &gt;=4.5, &lt;=3.0, &gt;4, etc.</small>
          </div>

          {/* Total Time Filter */}
          <div className="filter-field">
            <label htmlFor="total_time">Total Time (min)</label>
            <input
              id="total_time"
              type="text"
              placeholder="e.g., <=60, >30"
              value={filters.total_time}
              onChange={(e) => handleInputChange('total_time', e.target.value)}
            />
            <small>Use: &lt;=60, &gt;30, etc.</small>
          </div>

          {/* Calories Filter */}
          <div className="filter-field">
            <label htmlFor="calories">Calories</label>
            <input
              id="calories"
              type="text"
              placeholder="e.g., <=400, >200"
              value={filters.calories}
              onChange={(e) => handleInputChange('calories', e.target.value)}
            />
            <small>Use: &lt;=400, &gt;200, etc.</small>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="filter-actions">
          <button 
            type="submit" 
            className="btn-primary"
          >
             Search Recipes
          </button>
          
          {isSearchMode && (
            <button 
              type="button"
              className="btn-secondary"
              onClick={handleClear}
            >
              ✕ Clear Filters
            </button>
          )}
        </div>
      </form>

      {/* Help Text */}
      <div className="filter-help">
        <p><strong> Filter Tips:</strong></p>
        <ul>
          <li><strong>Title & Cuisine:</strong> Type any text to search</li>
          <li><strong>Rating, Time & Calories:</strong> Use comparison operators:
            <ul>
              <li><code>&gt;=4.5</code> - Greater than or equal to 4.5</li>
              <li><code>&lt;=60</code> - Less than or equal to 60</li>
              <li><code>&gt;200</code> - Greater than 200</li>
            </ul>
          </li>
          <li>Leave fields empty to not filter by that criteria</li>
          <li>Combine multiple filters for precise results</li>
        </ul>
      </div>
    </div>
  );
}

export default SearchFilters;