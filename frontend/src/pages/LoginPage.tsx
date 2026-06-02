// src/pages/LoginPage.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { api } from '../services/api';
import './AuthPages.css'; 

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await api.post('/auth/login', { email, password });
      
      const token = response.data.token || response.data.accessToken;
      const user = response.data.user || response.data; 

      if (token && user) {
        // 1. Сохраняем токен и юзера в стейт/localStorage через твой контекст
        login(token, user); 
        
        // 2. Умный редирект в зависимости от роли
        if (user.role === 'admin') {
         navigate('/admin'); // Отправляем просто в админку
          }else {
          navigate('/profile'); // Обычного клиента в профиль
        }
      }
    } catch (error: any) {
      console.error('Ошибка входа:', error.response?.data);
      const serverMessage = error.response?.data?.message;
      const displayMessage = Array.isArray(serverMessage) ? serverMessage[0] : serverMessage;
      
      alert(`Ошибка входа: ${displayMessage || 'Неверный email или пароль'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page container">
      <div className="auth-card">
        <h2>С возвращением!</h2>
        <p>Войдите в аккаунт</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              required 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
              placeholder="ваша@почта.ru"
            />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              placeholder="••••••••"
            />
          </div>
          <button type="submit" disabled={loading} className="auth-submit-btn">
            {loading ? 'Вход...' : 'Войти'}
          </button>
        </form>
        
        <div className="auth-footer">
          Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
        </div>
      </div>
    </div>
  );
};