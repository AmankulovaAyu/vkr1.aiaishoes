// src/pages/ProfilePage.tsx
import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './AuthPages.css'; // Используем те же стили карточек, что и при логине

export const ProfilePage: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();

  // Если пользователь не залогинен, отправляем его на страницу входа
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="auth-page container">
      <div className="auth-card" style={{ maxWidth: '500px' }}>
        <h2>Личный кабинет</h2>
        <p>Добро пожаловать, {user?.firstName || user?.name || 'Гость'}!</p>

        <div className="profile-info" style={{ textAlign: 'left', marginTop: '20px', marginBottom: '30px' }}>
          <div style={{ marginBottom: '15px', padding: '15px', backgroundColor: 'var(--color-bg-base)', borderRadius: 'var(--radius-sm)' }}>
            <p style={{ margin: '0 0 5px', color: 'var(--color-text-muted)', fontSize: '14px' }}>Email</p>
            <p style={{ margin: 0, fontWeight: '500' }}>{user?.email}</p>
          </div>
          
          <div style={{ marginBottom: '15px', padding: '15px', backgroundColor: 'var(--color-bg-base)', borderRadius: 'var(--radius-sm)' }}>
            <p style={{ margin: '0 0 5px', color: 'var(--color-text-muted)', fontSize: '14px' }}>Статус аккаунта</p>
            <p style={{ margin: 0, fontWeight: '500' }}>
              {user?.role === 'admin' ? ' Администратор' : ' Клиент'}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {/* Ссылка на будущую страницу истории заказов */}
          <Link 
            to="/orders" 
            style={{ 
              textAlign: 'center', 
              padding: '12px', 
              backgroundColor: 'var(--color-bg-base)', 
              color: 'var(--color-text-main)', 
              textDecoration: 'none', 
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-color)',
              fontWeight: '600'
            }}
          >
             Мои заказы
          </Link>

          <button 
            onClick={logout} 
            className="auth-submit-btn" 
            style={{ backgroundColor: '#ff7675', marginTop: '0' }}
          >
            Выйти из аккаунта
          </button>
        </div>
      </div>
    </div>
  );
};