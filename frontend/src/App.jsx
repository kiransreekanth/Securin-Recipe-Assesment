import React, { useState, useEffect } from 'react';
import axios from 'axios';
import RecipeTable from './components/RecipeTable';
import RecipeDrawer from './components/RecipeDrawer';
import SearchFilters from './components/SearchFilters';
import Pagination from './components/Pagination';
import DashboardCharts from './components/DashboardCharts';
import { LayoutDashboard, Menu } from 'lucide-react';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [stats, setStats] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const [currentPage, setCurrentPage] = useState(1);
  const [totalRecipes, setTotalRecipes] = useState(0);
  const [recipesPerPage] = useState(10);
  
  const [filters, setFilters] = useState({
    title: '', cuisine: '', rating: '', total_time: '', calories: ''
  });

  const fetchRecipes = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const params = { page, limit: recipesPerPage, ...filters };
      const response = await axios.get(`${API_BASE_URL}/recipes`, { params });
      
      setRecipes(response.data.data);
      setTotalRecipes(response.data.total);
      setStats(response.data.stats);
      setCurrentPage(page);
    } catch (err) {
      setError('Failed to fetch data. Please check backend connection.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes(1);
  }, []);

  const handleSearch = () => fetchRecipes(1);
  
  const handleClearFilters = () => {
    const emptyFilters = { title: '', cuisine: '', rating: '', total_time: '', calories: '' };
    setFilters(emptyFilters);
    setLoading(true);
    axios.get(`${API_BASE_URL}/recipes`, { params: { page: 1, limit: recipesPerPage, ...emptyFilters } })
      .then(res => {
        setRecipes(res.data.data);
        setTotalRecipes(res.data.total);
        setStats(res.data.stats);
        setCurrentPage(1);
        setLoading(false);
      });
  };

  return (
    <div className="app-container">
      {/* Sidebar Area */}
      <aside className="app-sidebar">
        <div className="logo-area">
          <LayoutDashboard size={28} color="#6366f1" />
          <h1>Chef<span className="highlight">Dash</span></h1>
        </div>
        <SearchFilters 
          filters={filters} 
          setFilters={setFilters} 
          onSearch={handleSearch} 
          onClear={handleClearFilters}
        />
      </aside>

      {/* Main Content Area */}
      <main className="app-content">
        <header className="content-header">
          {/* User profile removed as requested */}
          <h2>Recipe Analytics & Management</h2>
        </header>

        <div className="dashboard-scroll-area">
          {/* 1. Visualizations Section */}
          <section className="stats-section">
            {stats && <DashboardCharts stats={stats} />}
          </section>

          {/* 2. Data Table Section */}
          <section className="table-section">
            <div className="section-header">
              <h3>Recipe Database</h3>
              <span className="badge">{totalRecipes} Records</span>
            </div>

            {loading ? (
              <div className="loading-state"><div className="spinner"></div>Loading Data...</div>
            ) : error ? (
              <div className="error-message">{error}</div>
            ) : (
              <>
                <RecipeTable 
                  recipes={recipes} 
                  onRowClick={(r) => { setSelectedRecipe(r); setIsDrawerOpen(true); }} 
                />
                
                {/* Pagination is now styled within App.css */}
                <div className="pagination-wrapper">
                  <Pagination 
                    currentPage={currentPage}
                    totalRecipes={totalRecipes}
                    recipesPerPage={recipesPerPage}
                    onPageChange={fetchRecipes}
                  />
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      <RecipeDrawer 
        recipe={selectedRecipe} 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
      />
    </div>
  );
}

export default App;