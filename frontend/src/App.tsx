import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Layout } from './components/Layout/Layout';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage/CatalogPage'; // Добавлен импорт
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { ProfilePage } from './pages/ProfilePage';
import { OrdersPage } from './pages/OrderPage';
import { CartPage } from './pages/CartPage/CartPage';
import { AdminPage } from './pages/AdminPage/AdminPage';
import { AdminLogin } from './pages/AdminPage/AdminLogin';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/admin-login" element={<AdminLogin />} />
            
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/catalog" element={<CatalogPage />} /> {/* ДОБАВЛЕН МАРШРУТ */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* Корзина - только для обычных пользователей */}
              <Route element={<ProtectedRoute allowedRoles={['client', 'user']} redirectTo="/" />}>
                <Route path="/cart" element={<CartPage />} />
              </Route>

              {/* Личный кабинет */}
              <Route element={<ProtectedRoute allowedRoles={['client', 'user']} redirectTo="/" />}>
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/orders" element={<OrdersPage />} />
              </Route>

              {/* Админка */}
              <Route element={<ProtectedRoute allowedRoles={['admin']} redirectTo="/admin-login" />}>
                <Route path="/admin" element={<AdminPage />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;