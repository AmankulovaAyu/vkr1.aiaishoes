// src/components/ProductsGrid/ProductsGrid.tsx
import React, { useEffect, useState } from 'react';
import { api } from '../../services/api'; 
import { ProductCard } from '../ProductCard/ProductCard'; 
import './ProductsGrid.css';

interface Product {
  id: string;
  title: string;
  brand: string;
  description: string;
  price: number;
  discountPrice: number | null;
  sizes: number[];
  images: string[];
  isBestseller: boolean;
  isOnSale: boolean;
  stock: number;
  color: string;
}

export const ProductsGrid: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Запрашиваем 4 товара с бэкенда (твоя фильтрация из бэкенда это позволяет)
        const response = await api.get<{ data: Product[], total: number }>('/products?limit=4');
        setProducts(response.data.data);
      } catch (error) {
        console.error('Ошибка загрузки товаров:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p style={{ textAlign: 'center' }}>Собираем витрину...</p>;

  return (
    <section className="products-grid-section container">
      <h2 className="section-title">Новая коллекция</h2>
      
      <div className="products-grid">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p style={{ textAlign: 'center', gridColumn: '1 / -1' }}>В этом разделе пока нет товаров.</p>
        )}
      </div>
    </section>
  );
};