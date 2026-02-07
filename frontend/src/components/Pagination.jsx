import React from 'react';

function Pagination({ 
  currentPage, 
  totalRecipes, 
  recipesPerPage, 
  onPageChange
}) {
  
  const totalPages = Math.ceil(totalRecipes / recipesPerPage);

  if (totalPages <= 1) return null;

  const goToPreviousPage = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  const goToPage = (pageNumber) => {
    onPageChange(pageNumber);
  };

  const getPageNumbers = () => {
    const pages = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, currentPage + 2);

    if (currentPage <= 3) {
      endPage = Math.min(5, totalPages);
    }
    if (currentPage >= totalPages - 2) {
      startPage = Math.max(1, totalPages - 4);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="pagination-container">
      {/* Previous Button */}
      <button
        className="pagination-btn"
        onClick={goToPreviousPage}
        disabled={currentPage === 1}
      >
        ←
      </button>

      {/* First page if not in range */}
      {getPageNumbers()[0] > 1 && (
        <>
          <button className="pagination-number" onClick={() => goToPage(1)}>1</button>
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

      {/* Last page if not in range */}
      {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
        <>
          {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && (
            <span className="pagination-dots">...</span>
          )}
          <button className="pagination-number" onClick={() => goToPage(totalPages)}>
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
        →
      </button>
    </div>
  );
}

export default Pagination;