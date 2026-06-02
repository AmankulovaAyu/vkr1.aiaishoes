// src/components/Categories/Categories.tsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import './Categories.css';

// Описываем тип данных, которые отдаст твой бэкенд
interface Category {
  id: number;
  type: string;
  description: string;
}

export const Categories: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await api.get<Category[]>('/types');
        setCategories(response.data);
      } catch (error) {
        console.error('Ошибка загрузки категорий:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) return (
    <div className="categories-loading" style={{ textAlign: 'center', padding: '40px' }}>
      Загружаем категории...
    </div>
  );

  return (
    <section id="categories" className="categories-section container">
      <h2 className="section-title">Какую обувь ищете?</h2>
      
      <div className="categories-grid">
        {categories.map((cat) => (
          <Link to={`/catalog?type_id=${cat.id}`} key={cat.id} className="category-card">
            <div className="category-content">
              <h3>{cat.type}</h3>
              <p>{cat.description.length > 60 ? cat.description.substring(0, 60) + '...' : cat.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};