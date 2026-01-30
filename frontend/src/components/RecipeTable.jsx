
 //RecipeTable Component
 //Displays recipes in a table format with clickable rows


import React from 'react';

// Component to render star ratings
const StarRating = ({ rating }) => {
  if (!rating || isNaN(rating)) {
    return <span className="no-rating">No rating</span>;
  }
  
  // Create an array of 5 stars
  const stars = [];
  const fullStars = Math.floor(rating);  // Number of full stars
  const hasHalfStar = rating % 1 >= 0.5;  // Check if there's a half star
  
  // Add full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(<span key={i} className="star star-full">★</span>);
  }
  
  // Add half star if needed
  if (hasHalfStar && fullStars < 5) {
    stars.push(<span key="half" className="star star-half">★</span>);
  }
  
  // Add empty stars
  const emptyStars = 5 - stars.length;
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<span key={`empty-${i}`} className="star star-empty">☆</span>);
  }
  
  return (
    <div className="star-rating">
      {stars}
      <span className="rating-value">{rating.toFixed(1)}</span>
    </div>
  );
};

function RecipeTable({ recipes, onRowClick }) {
  
  // Function to truncate long text
  const truncateText = (text, maxLength = 50) => {
    if (!text) return 'N/A';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div className="table-container">
      <table className="recipe-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Cuisine</th>
            <th>Rating</th>
            <th>Total Time</th>
            <th>Serves</th>
          </tr>
        </thead>
        <tbody>
          {recipes.map((recipe) => (
            <tr 
              key={recipe.id}
              onClick={() => onRowClick(recipe)}
              className="recipe-row"
            >
              {/* Title - Truncated if too long */}
              <td className="title-cell" title={recipe.title}>
                {truncateText(recipe.title, 40)}
              </td>
              
              {/* Cuisine */}
              <td>{recipe.cuisine || 'N/A'}</td>
              
              {/* Rating with Stars */}
              <td>
                <StarRating rating={recipe.rating} />
              </td>
              
              {/* Total Time */}
              <td>
                {recipe.total_time 
                  ? `${recipe.total_time} min` 
                  : 'N/A'}
              </td>
              
              {/* Serves */}
              <td>{recipe.serves || 'N/A'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecipeTable;