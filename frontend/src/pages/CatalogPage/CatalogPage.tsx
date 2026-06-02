import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../../services/api';
import { ProductCard, Product } from '../../components/ProductCard/ProductCard';
import './CatalogPage.css';

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const currentCategory = searchParams.get('type_id');
  const currentFilter = searchParams.get('filter') || 'all';

  // Загрузка данных
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Загружаем категории и товары параллельно для скорости
        const [typesRes, prodRes] = await Promise.all([
          api.get('/types').catch(() => ({ data: [] })),
          api.get('/products').catch(() => ({ data: [] }))
        ]);

        // Универсальная распаковка категорий
        const cats = typesRes.data?.data || typesRes.data || [];
        setCategories(Array.isArray(cats) ? cats : []);

        // Универсальная распаковка товаров
        const prods = prodRes.data?.data || prodRes.data || [];
        setProducts(Array.isArray(prods) ? prods : []);
        
      } catch (error) {
        console.error("Критическая ошибка загрузки каталога:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Фильтрация
 const filteredProducts = products.filter(p => {
    // Приводим всё к строкам перед сравнением, чтобы избежать проблем с типами (string vs number)
    const pTypeId = String(p.type_id || p.type?.id || '');
    const cTypeId = String(currentCategory || '');
    
    const matchesCategory = !currentCategory || pTypeId === cTypeId;
    
    const matchesFilter = 
      currentFilter === 'all' ? true :
      currentFilter === 'bestseller' ? !!p.isBestseller :
      currentFilter === 'sale' ? !!p.isOnSale : true;
      
    return matchesCategory && matchesFilter;
  });

  return (
    <div className="catalog-page container">
      <h1 className="catalog-title">Каталог обуви</h1>

      <div className="catalog-content">
        <aside className="catalog-sidebar">
          <div className="filter-group">
            <h3>Подборки</h3>
            <button onClick={() => setSearchParams({})} className={currentFilter === 'all' ? 'active' : ''}>Все модели</button>
            <button onClick={() => setSearchParams({ filter: 'bestseller' })} className={currentFilter === 'bestseller' ? 'active' : ''}>Хиты продаж</button>
            <button onClick={() => setSearchParams({ filter: 'sale' })} className={currentFilter === 'sale' ? 'active' : ''}>Акции</button>
          </div>

          <div className="filter-group">
            <h3>Категории</h3>
            {categories.map(cat => (
              <button 
                key={cat.id} 
                onClick={() => setSearchParams({ type_id: String(cat.id) })}
                className={currentCategory === String(cat.id) ? 'active' : ''}
              >
                {cat.type}
              </button>
            ))}
          </div>
        </aside>

        <main className="catalog-grid">
          {loading ? (
            <p className="status-msg">Загрузка коллекции...</p>
          ) : filteredProducts.length > 0 ? (
            filteredProducts.map(p => <ProductCard key={p.id} product={p} />)
          ) : (
            <div className="no-products">
              <h2>Ничего не найдено</h2>
              <button onClick={() => setSearchParams({})}>Сбросить фильтры</button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};