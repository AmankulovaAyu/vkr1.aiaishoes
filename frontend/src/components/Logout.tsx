import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export const LogoutButton = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Очищает токен в AuthContext
    navigate('/login'); // Перекидывает на страницу входа
  };

  return (
    <button onClick={handleLogout} className="logout-btn">
      🚪 Выйти
    </button>
  );
};