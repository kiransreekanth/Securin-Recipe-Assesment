import React from 'react';
import { X, Clock, Users, Flame, ChefHat, Timer, AlignLeft } from 'lucide-react';

function RecipeDrawer({ recipe, isOpen, onClose }) {
  if (!isOpen || !recipe) return null;

  // Helper to safely parse nutrients
  const getNutrients = () => {
    try {
      return typeof recipe.nutrients === 'string'
        ? JSON.parse(recipe.nutrients)
        : recipe.nutrients || {};
    } catch (e) {
      return {};
    }
  };

  const nutrients = getNutrients();

  // Helper to safely parse lists (Ingredients/Instructions)
  const parseList = (data) => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    try {
        // Handle Python-style string lists or JSON strings
        return JSON.parse(data.replace(/'/g, '"'));
    } catch {
        // Fallback: split by newlines if it's just a text block
        return data.toString().split('\n').filter(line => line.trim());
    }
  };

  const ingredients = parseList(recipe.ingredients);
  const instructions = parseList(recipe.instructions);

  return (
    <>
      <div className={`drawer-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      
      <div className={`drawer ${isOpen ? 'open' : ''}`}>
        {/* --- Header (Sticky) --- */}
        <div className="drawer-header">
          <div className="header-top">
            <span className="cuisine-badge">{recipe.cuisine || 'General'}</span>
            <button className="close-btn" onClick={onClose}>
              <X size={24} />
            </button>
          </div>
          <h2>{recipe.title}</h2>
        </div>

        {/* --- Body (Scrollable) --- */}
        <div className="drawer-body">
            
            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-item">
                    <Clock size={18} className="stat-icon" />
                    <div>
                        <span className="stat-label">Total Time</span>
                        <span className="stat-value">{recipe.total_time || 0} m</span>
                    </div>
                </div>
                <div className="stat-item">
                    <Users size={18} className="stat-icon" />
                    <div>
                        <span className="stat-label">Servings</span>
                        <span className="stat-value">{recipe.serves || '-'}</span>
                    </div>
                </div>
                <div className="stat-item">
                    <Flame size={18} className="stat-icon" />
                    <div>
                        <span className="stat-label">Calories</span>
                        <span className="stat-value">{nutrients.calories || '-'}</span>
                    </div>
                </div>
            </div>

            {/* Description */}
            {recipe.description && (
                <div className="recipe-section description">
                    <p>"{recipe.description}"</p>
                </div>
            )}

            <hr className="divider" />

            {/* Ingredients */}
            <div className="recipe-section">
                <h3><ChefHat size={20} /> Ingredients</h3>
                <ul className="ingredients-list">
                    {ingredients.map((item, index) => (
                        <li key={index}>
                            <span className="bullet">•</span>
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <hr className="divider" />

            {/* Instructions */}
            <div className="recipe-section">
                <h3><AlignLeft size={20} /> Instructions</h3>
                <div className="instructions-list">
                    {instructions.map((step, index) => (
                        <div key={index} className="instruction-step">
                            <div className="step-number">{index + 1}</div>
                            <p>{step}</p>
                        </div>
                    ))}
                </div>
            </div>

            <hr className="divider" />

            {/* Nutrition Facts Grid */}
            <div className="recipe-section">
                <h3>Nutrition Facts</h3>
                <div className="nutrition-grid">
                    {Object.entries(nutrients).map(([key, value]) => {
                        if (key === 'calories') return null; // Already shown at top
                        // Format label: "fatContent" -> "Fat Content"
                        const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase()).replace('Content', '');
                        return (
                            <div key={key} className="nutrient-card">
                                <span className="nutrient-label">{label}</span>
                                <span className="nutrient-value">{value}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
      </div>
    </>
  );
}

export default RecipeDrawer;