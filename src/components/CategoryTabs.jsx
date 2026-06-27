import React from 'react';
import './CategoryTabs.css';

const categories = [
  { id: 'all', label: '전체보기' },
  { id: 'language', label: '어학 및 번역' },
  { id: 'club', label: '동아리 활동 관리' },
  { id: 'productivity', label: '생산성 및 데이터' }
];

const CategoryTabs = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="category-tabs">
      {categories.map(category => (
        <button
          key={category.id}
          className={`category-tab ${selectedCategory === category.id ? 'active' : ''}`}
          onClick={() => setSelectedCategory(category.id)}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
