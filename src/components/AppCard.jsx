import React, { useState } from 'react';
import { Star, Heart } from 'lucide-react';
import './AppCard.css';

const AppCard = ({ app, onClick }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  const toggleBookmark = (e) => {
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  return (
    <div className="app-card" onClick={() => onClick(app)}>
      <div className="app-card-header">
        <div className="app-icon" style={{ backgroundColor: app.iconBg }}>
          {app.icon}
        </div>
        <button 
          className="bookmark-btn" 
          onClick={toggleBookmark}
          aria-label="즐겨찾기"
        >
          {isBookmarked ? (
            <Star className="bookmark-icon active" fill="#FFDF85" stroke="#FFDF85" />
          ) : (
            <Star className="bookmark-icon" />
          )}
        </button>
      </div>
      <div className="app-card-body">
        <h3>{app.title}</h3>
        <p>{app.description}</p>
      </div>
      <div className="app-card-footer">
        <span className="category-tag">{app.categoryLabel}</span>
      </div>
    </div>
  );
};

export default AppCard;
