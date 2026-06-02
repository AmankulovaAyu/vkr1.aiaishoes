import React, { useEffect, useState } from 'react';
import { Hero } from '../../components/Hero/Hero';
import { Categories } from '../../components/Categories/Categories';
import { SizeCalculator } from '../../components/SizeCalculator/SizeCalculator';
import { Tips } from '../../components/Tips/Tips'; 
import { api } from '../../services/api';
import { ProductCard, Product } from '../../components/ProductCard/ProductCard';
import './HomePage.css';

export const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Загружаем все товары при открытии страницы
    api.get('/products')
      .then(res => setProducts(res.data.data || res.data || []))
      .catch(err => console.error('Ошибка загрузки товаров на главной:', err));
  }, []);

  // Разделяем товары по группам (берем максимум по 4 штуки для главной)
  const bestsellers = products.filter(p => p.isBestseller).slice(0, 4);
  const sales = products.filter(p => p.isOnSale).slice(0, 4);
  // "Остальные" - это те, у которых нет ни галочки Хит, ни галочки Акция
  const otherProducts = products.filter(p => !p.isBestseller && !p.isOnSale).slice(0, 4);

  return (
    <div className="home-page">
      {/* 1. Главный баннер всегда сверху */}
      <Hero />

      {/* 2. ХИТЫ ПРОДАЖ */}
      <div className="container" style={{ padding: '40px 0 20px' }}>
        {/* Применяем наш новый класс section-title */}
        <h2 className="section-title">Хиты продаж</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {bestsellers.length > 0 ? (
            bestsellers.map(p => <ProductCard key={p.id} product={p} />)
          ) : (
            <p style={{ textAlign: 'center', width: '100%', color: '#666' }}>Хиты формируются на основе ваших заказов.</p>
          )}
        </div>
      </div>

      {/* 3. КАТЕГОРИИ (Какие бывают) */}
      <div style={{ background: '#fcfcfc', padding: '20px 0' }}>
        <Categories />
      </div>

      {/* 4. СКИДКИ */}
      <div className="container" style={{ padding: '40px 0' }}>
        {/* Применяем наш новый класс section-title */}
        <h2 className="section-title">Выгодная акция</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {sales.length > 0 ? (
            sales.map(p => <ProductCard key={p.id} product={p} />)
          ) : (
            <p style={{ textAlign: 'center', width: '100%', color: '#666' }}>Скидки готовятся к запуску. Следите за обновлениями!</p>
          )}
        </div>
      </div>

      {/* 5. КАЛЬКУЛЯТОР РАЗМЕРОВ (Разбавляет вывод товаров) */}
      <div id="size-calculator" style={{ borderTop: '1px solid #eee', borderBottom: '1px solid #eee', background: '#f9f9f9', padding: '20px 0' }}>
        <SizeCalculator />
      </div>

      {/* 7. УХОД ЗА ОБУВЬЮ */}
      <div id="tips" style={{ paddingBottom: '40px' }}>
        <Tips />
      </div>

    </div>
  );
};