import React from 'react';
import './HeroBanner.css';

const HeroBanner = () => {
  return (
    <div className="hero-banner">
      <div className="hero-content">
        <h1>배움이 싹트는 교육용 웹앱 선물 가게 🎁</h1>
        <p>어학부터 동아리, 생산성 툴까지 필요한 모든 앱을 한 곳에서 편하게 만나보세요.</p>
      </div>
      {/* 귀여운 일러스트 장식이 들어갈 수 있는 공간 */}
      <div className="hero-illustration">
        <div className="cloud cloud-1">☁️</div>
        <div className="cloud cloud-2">☁️</div>
        <div className="star star-1">✨</div>
      </div>
    </div>
  );
};

export default HeroBanner;
