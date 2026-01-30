
//Pagination Component
//Handles page navigation and items per page selection


import React from 'react';

function Pagination({ 
  currentPage, 
  totalRecipes, 
  recipesPerPage, 
  onPageChange, 
  onRecipesPerPageChange 
}) {
  
  // Calculate total number of pages
  const totalPages = Math.ceil(totalRecipes / recipesPerPage);

  // Calculate which recipes are being shown
  const startRecipe = (currentPage - 1) * recipesPerPage + 1;
  const endRecipe = Math.min(currentPage * recipesPerPage, totalRecipes);

  // Handle previous page
  const goToPreviousPage = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  // Handle next page
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  // Handle direct page number click
  const goToPage = (pageNumber) => {
    onPageChange(pageNumber);
  };

  // Generate page numbers to display
  // We show current page and 2 pages before and after it
  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);
    
    // Adjust if we're near the start
    if (currentPage <= 3) {
      endPage = Math.min(maxPagesToShow, totalPages);
    }
    
    // Adjust if we're near the end
    if (currentPage >= totalPages - 2) {
      startPage = Math.max(1, totalPages - maxPagesToShow + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    
    return pages;
  };

  return (
    <div className="pagination-container">
      
      {/* Results per page selector */}
      <div className="results-per-page">
        <label htmlFor="perPage">Results per page:</label>
        <select
          id="perPage"
          value={recipesPerPage}
          onChange={(e) => onRecipesPerPageChange(Number(e.target.value))}
        >
          <option value={15}>15</option>
          <option value={20}>20</option>
          <option value={25}>25</option>
          <option value={30}>30</option>
          <option value={50}>50</option>
        </select>
      </div>

      {/* Showing X-Y of Z recipes */}
      <div className="pagination-info">
        Showing {startRecipe} - {endRecipe} of {totalRecipes} recipes
      </div>

      {/* Page navigation buttons */}
      <div className="pagination-controls">
        
        {/* Previous Button */}
        <button
          className="pagination-btn"
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
        >
          ← Previous
        </button>

        {/* First page if not visible */}
        {getPageNumbers()[0] > 1 && (
          <>
            <button
              className="pagination-number"
              onClick={() => goToPage(1)}
            >
              1
            </button>
            {getPageNumbers()[0] > 2 && <span className="pagination-dots">...</span>}
          </>
        )}

        {/* Page Numbers */}
        {getPageNumbers().map(pageNum => (
          <button
            key={pageNum}
            className={`pagination-number ${pageNum === currentPage ? 'active' : ''}`}
            onClick={() => goToPage(pageNum)}
          >
            {pageNum}
          </button>
        ))}

        {/* Last page if not visible */}
        {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
          <>
            {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && (
              <span className="pagination-dots">...</span>
            )}
            <button
              className="pagination-number"
              onClick={() => goToPage(totalPages)}
            >
              {totalPages}
            </button>
          </>
        )}

        {/* Next Button */}
        <button
          className="pagination-btn"
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
        >
          Next →
        </button>
      </div>
    </div>
  );
}

export default Pagination;