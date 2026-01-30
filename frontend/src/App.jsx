
 //Main App Component
 //This is the root component that holds everything together


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RecipeTable from './components/RecipeTable';
import RecipeDrawer from './components/RecipeDrawer';
import SearchFilters from './components/SearchFilters';
import Pagination from './components/Pagination';

// Base URL for API
const API_BASE_URL = 'http://localhost:5000/api';

function App() {

  // useState is a React Hook that stores data that can change

  // Stores the list of recipes fetched from API
  const [recipes, setRecipes] = useState([]);
  
  // Stores the recipe selected by user to show details
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  
  // Controls whether the detail drawer is open or closed
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Loading state shows loading message while fetching data
  const [loading, setLoading] = useState(false);
  
  // Error state stores error message if API call fails
  const [error, setError] = useState(null);
  
  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);  // Current page number
  const [totalRecipes, setTotalRecipes] = useState(0);  // Total number of recipes
  const [recipesPerPage, setRecipesPerPage] = useState(15);  // Recipes per page (customizable)
  
  // Search filter states
  const [filters, setFilters] = useState({
    title: '',
    cuisine: '',
    rating: '',
    total_time: '',
    calories: ''
  });
  
  // Track if we're in search mode or normal mode
  const [isSearchMode, setIsSearchMode] = useState(false);

  // FETCH RECIPES - Normal Mode with Pagination

  const fetchRecipes = async (page = 1, limit = 15) => {
    setLoading(true);  // Show loading indicator
    setError(null);    // Clear any previous errors
    
    try {
      // Make API call to get paginated recipes
      const response = await axios.get(`${API_BASE_URL}/recipes`, {
        params: {
          page: page,
          limit: limit
        }
      });
      
      // Update state with received data
      setRecipes(response.data.data);
      setTotalRecipes(response.data.total);
      setCurrentPage(page);
      
    } catch (err) {
      // Handle errors
      setError('Failed to fetch recipes. Please check if the backend is running.');
      console.error('Error fetching recipes:', err);
    } finally {
      setLoading(false);  // Hide loading indicator
    }
  };

  // SEARCH RECIPES - Search Mode with Filters

  const searchRecipes = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Build query parameters from filters 
      const params = {};
      if (filters.title) params.title = filters.title;
      if (filters.cuisine) params.cuisine = filters.cuisine;
      if (filters.rating) params.rating = filters.rating;
      if (filters.total_time) params.total_time = filters.total_time;
      if (filters.calories) params.calories = filters.calories;
      
      // Make API call to search endpoint
      const response = await axios.get(`${API_BASE_URL}/recipes/search`, { params });
      
      // Update state with search results
      setRecipes(response.data.data);
      setIsSearchMode(true);  // We're now in search mode
      
    } catch (err) {
      setError('Failed to search recipes. Please try again.');
      console.error('Error searching recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  // CLEAR FILTERS - Go back to normal mode

  const clearFilters = () => {
    // Reset all filters
    setFilters({
      title: '',
      cuisine: '',
      rating: '',
      total_time: '',
      calories: ''
    });
    setIsSearchMode(false);
    // Fetch first page of all recipes
    fetchRecipes(1, recipesPerPage);
  };

  // HANDLE ROW CLICK - Open recipe details

  const handleRowClick = (recipe) => {
    setSelectedRecipe(recipe);
    setIsDrawerOpen(true);
  };

  // CLOSE DRAWER

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setSelectedRecipe(null);
  };

  // HANDLE PAGINATION CHANGE

  const handlePageChange = (newPage) => {
    if (!isSearchMode) {
      fetchRecipes(newPage, recipesPerPage);
    }
  };

  // HANDLE RECIPES PER PAGE CHANGE

  const handleRecipesPerPageChange = (newLimit) => {
    setRecipesPerPage(newLimit);
    if (!isSearchMode) {
      fetchRecipes(1, newLimit);  // Reset to first page with new limit
    }
  };

  // useEffect - Runs when component first loads
  // This is like an "onLoad" event

  useEffect(() => {
    // Fetch recipes when app first loads
    fetchRecipes(1, recipesPerPage);
  }, []);  // Empty array means this runs only once when component mounts

  // RENDER UI

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <h1> Recipe Management System</h1>
        <p>Discover and explore delicious recipes from around the world</p>
      </header>

      {/* Main Content */}
      <div className="app-content">
        
        {/* Search Filters Section */}
        <SearchFilters 
          filters={filters}
          setFilters={setFilters}
          onSearch={searchRecipes}
          onClear={clearFilters}
          isSearchMode={isSearchMode}
        />

        {/* Loading State */}
        {loading && (
          <div className="loading-message">
            <div className="spinner"></div>
            <p>Loading recipes...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="error-message">
            <p> {error}</p>
          </div>
        )}

        {/* No Results State */}
        {!loading && !error && recipes.length === 0 && (
          <div className="no-results">
            <p> No recipes found</p>
            {isSearchMode && (
              <button onClick={clearFilters} className="btn-primary">
                Clear Filters
              </button>
            )}
          </div>
        )}

        {/* Recipe Table */}
        {!loading && !error && recipes.length > 0 && (
          <>
            <RecipeTable 
              recipes={recipes}
              onRowClick={handleRowClick}
            />

            {/* Pagination - Only show in normal mode */}
            {!isSearchMode && (
              <Pagination 
                currentPage={currentPage}
                totalRecipes={totalRecipes}
                recipesPerPage={recipesPerPage}
                onPageChange={handlePageChange}
                onRecipesPerPageChange={handleRecipesPerPageChange}
              />
            )}

            {/* Search Results Info */}
            {isSearchMode && (
              <div className="search-info">
                <p>Found {recipes.length} recipe(s) matching your search</p>
                <button onClick={clearFilters} className="btn-secondary">
                  View All Recipes
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Recipe Detail Drawer */}
      <RecipeDrawer 
        recipe={selectedRecipe}
        isOpen={isDrawerOpen}
        onClose={closeDrawer}
      />
    </div>
  );
}

export default App;