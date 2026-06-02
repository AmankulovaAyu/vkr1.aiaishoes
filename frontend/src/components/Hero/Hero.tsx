// src/components/Hero/Hero.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

export const Hero: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-overlay">
        <div className="container hero-content">
          <h1>Обнимая каждый твой шаг</h1>
          <p>Элегантная и комфортная обувь, созданная с заботой о тебе. Открой для себя новую коллекцию AiAi SHOES.</p>
          <Link to="/catalog" className="hero-btn">Смотреть коллекцию</Link>
        </div>
      </div>
    </section>
  );
};