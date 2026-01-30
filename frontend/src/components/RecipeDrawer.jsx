
 //RecipeDrawer Component
 //Side drawer that shows detailed information about a selected recipe
 //Opens from the right side when a recipe row is clicked


import React, { useState } from 'react';

function RecipeDrawer({ recipe, isOpen, onClose }) {
  // State to control whether time details (prep/cook time) are expanded
  const [isTimeExpanded, setIsTimeExpanded] = useState(false);

  // If drawer is not open or no recipe selected, don't render anything
  if (!isOpen || !recipe) {
    return null;
  }

  // Parse nutrients from JSON if it's a string, otherwise use as-is
  const nutrients = typeof recipe.nutrients === 'string' 
    ? JSON.parse(recipe.nutrients) 
    : recipe.nutrients;

  return (
    <>
      {/* Overlay - Dark background that covers the main content */}
      <div 
        className={`drawer-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}  // Close drawer when clicking outside
      ></div>

      {/* Drawer - Slide-in panel from right side */}
      <div className={`drawer ${isOpen ? 'open' : ''}`}>
        
        {/* Drawer Header */}
        <div className="drawer-header">
          <div>
            <h2>{recipe.title}</h2>
            <p className="cuisine-tag">{recipe.cuisine || 'N/A'}</p>
          </div>
          {/* Close Button */}
          <button 
            className="close-button"
            onClick={onClose}
            aria-label="Close drawer"
          >
            ✕
          </button>
        </div>

        {/* Drawer Content */}
        <div className="drawer-content">
          
          {/* Description Section */}
          <div className="detail-section">
            <h3>Description</h3>
            <p>{recipe.description || 'No description available'}</p>
          </div>

          {/* Time Section */}
          <div className="detail-section">
            <div 
              className="expandable-header"
              onClick={() => setIsTimeExpanded(!isTimeExpanded)}
            >
              <h3>Total Time</h3>
              {/* Expand/Collapse Icon */}
              <span className="expand-icon">
                {isTimeExpanded ? '▼' : '▶'}
              </span>
            </div>
            
            <p className="time-value">
              {recipe.total_time ? `${recipe.total_time} minutes` : 'N/A'}
            </p>

            {/* Expanded Time Details - shown only when expanded */}
            {isTimeExpanded && (
              <div className="time-details">
                <div className="time-item">
                  <strong>Prep Time:</strong>
                  <span>{recipe.prep_time ? `${recipe.prep_time} min` : 'N/A'}</span>
                </div>
                <div className="time-item">
                  <strong>Cook Time:</strong>
                  <span>{recipe.cook_time ? `${recipe.cook_time} min` : 'N/A'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Rating Section */}
          <div className="detail-section">
            <h3>Rating</h3>
            <div className="rating-display">
              {recipe.rating ? (
                <>
                  <span className="rating-stars">
                    {'★'.repeat(Math.floor(recipe.rating))}
                    {'☆'.repeat(5 - Math.floor(recipe.rating))}
                  </span>
                  <span className="rating-number">{recipe.rating.toFixed(1)} / 5.0</span>
                </>
              ) : (
                <span>No rating available</span>
              )}
            </div>
          </div>

          {/* Servings Section */}
          <div className="detail-section">
            <h3>Serves</h3>
            <p>{recipe.serves || 'N/A'}</p>
          </div>

          {/* Nutrition Section */}
          <div className="detail-section">
            <h3>Nutritional Information</h3>
            
            {nutrients && Object.keys(nutrients).length > 0 ? (
              <table className="nutrition-table">
                <thead>
                  <tr>
                    <th>Nutrient</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Calories */}
                  {nutrients.calories && (
                    <tr>
                      <td>Calories</td>
                      <td>{nutrients.calories}</td>
                    </tr>
                  )}
                  
                  {/* Carbohydrates */}
                  {nutrients.carbohydrateContent && (
                    <tr>
                      <td>Carbohydrates</td>
                      <td>{nutrients.carbohydrateContent}</td>
                    </tr>
                  )}
                  
                  {/* Cholesterol */}
                  {nutrients.cholesterolContent && (
                    <tr>
                      <td>Cholesterol</td>
                      <td>{nutrients.cholesterolContent}</td>
                    </tr>
                  )}
                  
                  {/* Fiber */}
                  {nutrients.fiberContent && (
                    <tr>
                      <td>Fiber</td>
                      <td>{nutrients.fiberContent}</td>
                    </tr>
                  )}
                  
                  {/* Protein */}
                  {nutrients.proteinContent && (
                    <tr>
                      <td>Protein</td>
                      <td>{nutrients.proteinContent}</td>
                    </tr>
                  )}
                  
                  {/* Saturated Fat */}
                  {nutrients.saturatedFatContent && (
                    <tr>
                      <td>Saturated Fat</td>
                      <td>{nutrients.saturatedFatContent}</td>
                    </tr>
                  )}
                  
                  {/* Sodium */}
                  {nutrients.sodiumContent && (
                    <tr>
                      <td>Sodium</td>
                      <td>{nutrients.sodiumContent}</td>
                    </tr>
                  )}
                  
                  {/* Sugar */}
                  {nutrients.sugarContent && (
                    <tr>
                      <td>Sugar</td>
                      <td>{nutrients.sugarContent}</td>
                    </tr>
                  )}
                  
                  {/* Total Fat */}
                  {nutrients.fatContent && (
                    <tr>
                      <td>Total Fat</td>
                      <td>{nutrients.fatContent}</td>
                    </tr>
                  )}
                </tbody>
              </table>
            ) : (
              <p>No nutritional information available</p>
            )}
          </div>

        </div>
      </div>
    </>
  );
}

export default RecipeDrawer;