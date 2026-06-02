import React from 'react';
import './SaleBanner.css';

export const SaleBanner: React.FC = () => {
  return (
    <div className="sale-banner-container">
      <div className="sale-banner-content">
        <h2>Грандиозная распродажа в AiAi SHOES!</h2>
        <p>Скидки на выделенный ассортимент. Найди свою идеальную пару по лучшей цене.</p>
      </div>
    </div>
  );
};