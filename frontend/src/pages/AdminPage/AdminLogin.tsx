// src/pages/AdminPage/AdminLogin.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../services/api';
import './AdminPage.css';

export const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await api.post('/auth/login', { email, password });
      const token = response.data.token || response.data.accessToken;
      const userData = response.data.user;
      
      if (token && userData) {
        login(token, userData);
        navigate('/admin');
      } else {
        alert('❌ Неверный ответ сервера');
      }
    } catch (error) {
      console.error(error);
      alert('❌ Неверный email или пароль');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-wrapper">
      <div className="admin-login-card">
        <h2>Вход для администратора</h2>
        <p>Система управления AiAi SHOES</p>
        
        <form onSubmit={handleLogin} className="admin-login-form">
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              required 
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
          </div>
          
          <div className="form-group">
            <label>Пароль</label>
            <input 
              type="password" 
              required 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />
          </div>
          
          <button type="submit" disabled={loading} className="admin-submit-btn">
            {loading ? 'Авторизация...' : 'Войти в систему'}
          </button>
        </form>
      </div>
    </div>
  );
};