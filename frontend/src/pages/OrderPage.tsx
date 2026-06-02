// src/pages/OrdersPage.tsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import './AuthPages.css'; // Возьмем стили от карточек профиля

interface Order {
  id: string | number;
  createdAt: string;
  totalPrice: number;
  status: string;
}

export const OrdersPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Если пользователь не залогинен, не делаем запрос
    if (!isAuthenticated) return;

    // Стучимся на бэкенд, чтобы получить заказы текущего пользователя
    // Токен автоматически подставится благодаря нашему AuthContext
    api.get('/orders/my') // Уточни этот роут (может быть /orders/user или просто /orders)
      .then(res => {
        setOrders(Array.isArray(res.data) ? res.data : []);
      })
      .catch(err => console.error('Ошибка загрузки заказов', err))
      .finally(() => setLoading(false));
  }, [isAuthenticated]);

  // Функция для красивого отображения статуса
  const getStatusBadge = (status: string) => {
    // Приводим статус к нижнему регистру на случай несовпадений
    switch (status?.toLowerCase()) {
      case 'new': return <span style={{ color: '#0984e3', fontWeight: 'bold' }}>🆕 Обрабатывается</span>;
      case 'payment_pending': return <span style={{ color: '#e17055', fontWeight: 'bold' }}>⏳ Ожидает оплаты</span>;
      case 'paid': return <span style={{ color: '#00b894', fontWeight: 'bold' }}>💸 Оплачен</span>;
      case 'processing': return <span style={{ color: '#fdcb6e', fontWeight: 'bold' }}>⚙️ Собирается</span>;
      case 'shipped': return <span style={{ color: '#a29bfe', fontWeight: 'bold' }}>📦 В пути</span>;
      case 'delivered': return <span style={{ color: '#00b894', fontWeight: 'bold' }}>✅ Доставлен</span>;
      case 'cancelled': return <span style={{ color: '#d63031', fontWeight: 'bold' }}>❌ Отменён</span>;
      default: return <span style={{ fontWeight: 'bold' }}>{status}</span>;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="auth-page container">
        <div className="auth-card">
          <h2>Доступ закрыт</h2>
          <p>Пожалуйста, войдите в аккаунт, чтобы просматривать историю заказов.</p>
          <Link to="/login" className="auth-submit-btn" style={{ display: 'block', textAlign: 'center', textDecoration: 'none' }}>Войти</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-page container" style={{ alignItems: 'flex-start', paddingTop: '40px' }}>
      <div className="auth-card" style={{ maxWidth: '800px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2 style={{ margin: 0 }}>📦 Мои заказы</h2>
          <Link to="/profile" style={{ color: 'var(--color-primary)', textDecoration: 'none', fontWeight: '500' }}>← В профиль</Link>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>Загружаем историю покупок...</p>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '20px' }}>У вас пока нет заказов.</p>
            <Link to="/catalog" className="auth-submit-btn" style={{ textDecoration: 'none', display: 'inline-block', width: 'auto', padding: '10px 20px' }}>
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {orders.map(order => (
              <div key={order.id} style={{ 
                border: '1px solid var(--border-color)', 
                borderRadius: 'var(--radius-sm)', 
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '15px'
              }}>
                <div>
                  <p style={{ margin: '0 0 5px', fontWeight: 'bold', fontSize: '18px' }}>Заказ #{String(order.id).slice(-6)}</p>
                  <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: '14px' }}>
                    от {new Date(order.createdAt).toLocaleDateString('ru-RU')}
                  </p>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                  <p style={{ margin: '0 0 5px', fontSize: '18px', fontWeight: 'bold' }}>{order.totalPrice?.toLocaleString()} С</p>
                  <p style={{ margin: 0, fontSize: '14px' }}>{getStatusBadge(order.status)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};