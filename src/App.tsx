import { BrowserRouter, Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { FeedPage } from './pages/FeedPage';
import { GridPage } from './pages/GridPage';
import LoginPage from './pages/LoginPage/LoginPage';

import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store'; 
import { logoutUserAsync } from './slices/userSlice'; 
import { AddPage } from './pages/AddPage';
import { useEffect } from 'react';
import { checkAuthAsync } from './slices/userSlice';

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate(); // Для редиректа после выхода
  const dispatch = useDispatch<AppDispatch>();

  // Достаем данные об авторизации из Redux
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);
  const username = useSelector((state: RootState) => state.user.username);

  // Обработчик выхода
  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault(); // Предотвращаем переход по ссылке
    await dispatch(logoutUserAsync());
    navigate('/'); // Перекидываем на главную (в ленту)
  };

  return (
    <nav className="bottom-nav">
      <Link to="/" className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}>
        Лента
      </Link>
      <Link to="/add" className={`nav-item ${location.pathname === '/add' ? 'active' : ''}`}>
        Добавление
      </Link>
      <Link to="/grid" className={`nav-item ${location.pathname === '/grid' ? 'active' : ''}`}>
        Плитка
      </Link>

      {!isAuthenticated ? (
        <Link to="/login" className={`nav-item login-btn ${location.pathname === '/login' ? 'active' : ''}`}>
          Вход
        </Link>
      ) : (
        <div 
          className="nav-item login-btn active" 
          onClick={handleLogout} 
          style={{ cursor: 'pointer', color: '#dc3545' /* Красный цвет для выхода */ }}
          title={`Выйти из аккаунта ${username}`}
        >
          Выход
        </div>
      )}
    </nav>
  );
};

function App() {
  const dispatch = useDispatch<AppDispatch>();

  // ПРОВЕРКА АВТОРИЗАЦИИ ПРИ СТАРТЕ
  useEffect(() => {
    dispatch(checkAuthAsync());
  }, [dispatch]);
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}> 
      <div className="app-container">
        <main className="content-area">
          <Routes>
            <Route path="/" element={<FeedPage />} />
            <Route path="/add" element={<AddPage />} />
            <Route path="/grid" element={<GridPage />} />
            <Route path="/login" element={<LoginPage />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default App;