// src/components/AdminRoute.tsx
import React from 'react';
import { Navigate } from 'react-router-dom';

// Заменили JSX.Element на React.ReactNode
export const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const token = localStorage.getItem('admin_token');
  
  if (!token) {
    // Если токена нет, кидаем на страницу логина
    return <Navigate to="/admin-login" replace />;
  }

  // Оборачиваем children во фрагмент, чтобы TS точно не ругался
  return <>{children}</>;
};