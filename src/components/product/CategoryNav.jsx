import { useState } from 'react';
import PropTypes from 'prop-types';

/**
 * CategoryNav Component - Sidebar category navigation
 */
const CategoryNav = ({ 
  categories = [],
  activeCategory,
  onCategoryChange,
  className = ''
}) => {
  const [expandedCategories, setExpandedCategories] = useState({});
  
  const toggleCategory = (categoryId) => {
    setExpandedCategories(prev => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };
  
  const renderCategory = (category, level = 0) => {
    const hasChildren = category.children && category.children.length > 0;
    const isExpanded = expandedCategories[category.id];
    const isActive = activeCategory === category.id;
    
    return (
      <div key={category.id} className={level > 0 ? 'ml-4' : ''}>
        <button
          onClick={() => {
            if (hasChildren) {
              toggleCategory(category.id);
            }
            onCategoryChange?.(category.id);
          }}
          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${
            isActive 
              ? 'bg-orange text-white font-medium' 
              : 'text-ash-text hover:bg-cream'
          }`}
        >
          <span className="flex items-center gap-2">
            {category.icon && <span>{category.icon}</span>}
            {category.name}
            {category.count && (
              <span className={`text-xs ${isActive ? 'text-white/80' : 'text-ash'}`}>
                ({category.count})
              </span>
            )}
          </span>
          {hasChildren && (
            <svg
              className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          )}
        </button>
        
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {category.children.map(child => renderCategory(child, level + 1))}
          </div>
        )}
      </div>
    );
  };
  
  return (
    <nav className={`bg-white rounded-card shadow-soft p-4 ${className}`}>
      <h3 className="text-lg font-semibold text-ash-text mb-4">Categories</h3>
      <div className="space-y-1">
        {categories.map(category => renderCategory(category))}
      </div>
    </nav>
  );
};

CategoryNav.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      name: PropTypes.string.isRequired,
      icon: PropTypes.node,
      count: PropTypes.number,
      children: PropTypes.array,
    })
  ),
  activeCategory: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onCategoryChange: PropTypes.func,
  className: PropTypes.string,
};

export default CategoryNav;
