import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useCart } from '../../contexts/CartContext';
import './Layout.css';

const routeNames: Record<string, string> = {
  'catalog': 'Каталог',
  'cart': 'Корзина',
  'login': 'Вход',
  'register': 'Регистрация',
  'profile': 'Личный кабинет',
  'orders': 'Мои заказы',
  'admin': 'Панель управления',
};

export const Layout: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const location = useLocation();

  const pathnames = location.pathname.split('/').filter((x) => x);
  
  // Проверяем, на главной ли мы странице
  const isHomePage = location.pathname === '/';

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="site-layout">
      {/* 1. ГЛАВНЫЙ ХЕДЕР */}
      <header className="main-header">
        <div className="container header-container">
          <Link to="/" className="logo-link">AiAi SHOES</Link>

          <nav className="header-nav">
            <Link to="/">Главная</Link>
            <Link to="/catalog">Каталог</Link>
            <Link to="/catalog">Категории</Link>
            <a href="/#size-calculator">Подобрать размер</a>
            <a href="/#tips">Уход за обувью</a>
          </nav>

          <div className="header-actions">
            {isAuthenticated ? (
              <div className="header-actions-group">
                <Link to={user?.role === 'admin' ? '/admin' : '/profile'} className="action-link">
                  👤 {user?.role === 'admin' ? 'Админка' : 'Кабинет'}
                </Link>
                <button onClick={logout} className="logout-btn-header" style={{ marginLeft: '10px', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>Выйти</button>
              </div>
            ) : (
              <Link to="/login" className="action-link">Войти</Link>
            )}

            {/* Корзина - скрыта для админа */}
            {user?.role !== 'admin' && (
              <Link to="/cart" className="action-link cart-link">
                🛒 Корзина
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* 2. ХЛЕБНЫЕ КРОШКИ */}
      {pathnames.length > 0 && (
        <div className="breadcrumbs-container">
          <div className="container breadcrumbs">
            <Link to="/" className="breadcrumb-link">Главная</Link>
            {pathnames.map((value, index) => {
              const to = `/${pathnames.slice(0, index + 1).join('/')}`;
              const isLast = index === pathnames.length - 1;
              const name = routeNames[value] || value;
              return (
                <React.Fragment key={to}>
                  <span className="breadcrumb-separator">/</span>
                  {isLast ? <span className="breadcrumb-current">{name}</span> : <Link to={to} className="breadcrumb-link">{name}</Link>}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. ОСНОВНОЙ КОНТЕНТ */}
      <main className="main-content">
        <Outlet /> 
      </main>

      {/* 4. ФУТЕР */}
      <footer className="main-footer">
        <div className="footer-container">
          <div className="footer-col">
            <h3 style={{fontFamily: "'Playfair Display', serif", fontSize: '24px', margin: '0 0 15px 0'}}>AiAi SHOES</h3>
            <p>Модная женская обувь.</p>
            <p>Качество и комфорт каждый день.</p>
          </div>
          
          <div className="footer-col">
            <h3 style={{fontSize: '18px', margin: '0 0 15px 0'}}>Навигация</h3>
            <Link to="/catalog">Каталог товаров</Link>
            <Link to="/cart">Ваша корзина</Link>
            <a href="/#size-calculator">Как выбрать размер?</a>
          </div>
          
          <div className="footer-col">
            <h3 style={{fontSize: '18px', margin: '0 0 15px 0'}}>Наши точки на Дордое</h3>
            <p>📍 Мир обуви, ряд 154</p>
            <p>📞 Телефон: +996 507 011 203</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 AiAi SHOES. Все права защищены.</p>
        </div>
      </footer>
    </div>
  );
};