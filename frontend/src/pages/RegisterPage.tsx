// src/pages/RegisterPage.tsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './AuthPages.css';

export const RegisterPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',     // ИСПРАВЛЕНО: теперь как в DTO бэкенда!
    email: '',
    password: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
    await api.post('/users/register', formData);
      alert('✅ Регистрация успешна! Теперь вы можете войти.');
      navigate('/login');
    } catch (error: any) {
      // Теперь мы будем видеть реальную причину отказа от NestJS
      console.error('ОШИБКА БЭКЕНДА:', error.response?.data);
      
      const serverMessage = error.response?.data?.message;
      const displayMessage = Array.isArray(serverMessage) ? serverMessage[0] : serverMessage;
      
      alert(`❌ Ошибка: ${displayMessage || 'Проверьте данные или email уже занят'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page container">
      <div className="auth-card">
        <h2>Регистрация</h2>
        <p>Присоединяйтесь к AiAi SHOES</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Имя</label>
            <input 
              type="text" 
              required 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} // ИСПРАВЛЕНО
              placeholder="Аяна" 
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input 
              type="email" 
              required 
              value={formData.email} 
              onChange={e => setFormData({...formData, email: e.target.value})} 
              placeholder="ваша@почта.ru" 
            />
          </div>
          <div className="form-group">
            <label>Телефон</label>
            <input 
              type="tel" 
              value={formData.phone} 
              onChange={e => setFormData({...formData, phone: e.target.value})} 
              placeholder="+996 500 000 000" 
            />
          </div>
          <div className="form-group">
            <label>Пароль</label>
            <input 
              type="password" 
              required 
              value={formData.password} 
              onChange={e => setFormData({...formData, password: e.target.value})} 
              placeholder="Минимум 6 символов" 
            />
          </div>
          
          <button type="submit" disabled={loading} className="auth-submit-btn">
            {loading ? 'Создаем аккаунт...' : 'Зарегистрироваться'}
          </button>
        </form>
        
        <div className="auth-footer">
          Уже есть аккаунт? <Link to="/login">Войти</Link>
        </div>
      </div>
    </div>
  );
};