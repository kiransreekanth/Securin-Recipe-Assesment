import React from 'react';
import { Star, Clock, ChefHat, Users } from 'lucide-react';

function RecipeTable({ recipes, onRowClick }) {
  if (!recipes || recipes.length === 0) {
    return <div className="no-data">No recipes found matching your filters.</div>;
  }

  // Frontend safeguard: Ensure unique recipes by ID
  const uniqueRecipes = Array.from(new Map(recipes.map(item => [item.id, item])).values());

  return (
    <div className="table-responsive">
      <table className="recipe-table">
        <thead>
          <tr>
            <th>Recipe</th>
            <th>Cuisine</th>
            <th>Rating</th>
            <th>Time</th>
            <th>Serves</th>
          </tr>
        </thead>
        <tbody>
          {uniqueRecipes.map((recipe) => (
            <tr key={recipe.id} onClick={() => onRowClick(recipe)} className="recipe-row">
              <td>
                <div className="cell-content">
                  <span className="recipe-title">{recipe.title}</span>
                </div>
              </td>
              <td>
                <span className="badge-pill">{recipe.cuisine || 'General'}</span>
              </td>
              <td>
                <div className="rating-cell">
                  <Star size={14} fill="#f59e0b" color="#f59e0b" />
                  <span>{recipe.rating ? parseFloat(recipe.rating).toFixed(1) : '-'}</span>
                </div>
              </td>
              <td>
                <div className="time-cell">
                  <Clock size={14} />
                  <span>{recipe.total_time || 0}m</span>
                </div>
              </td>
              <td>
                <div className="serves-cell">
                  <Users size={14} />
                  <span>{recipe.serves || '-'}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecipeTable;