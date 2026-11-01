import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import { FeedPage } from './pages/FeedPage';
import { GridPage } from './pages/GridPage';

const AddPage = () => <div className="p-3"><h2>Добавление</h2></div>;
const LoginPage = () => <div className="p-3"><h2>Вход</h2></div>;

const BottomNav = () => {
  const location = useLocation();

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
      <Link to="/login" className={`nav-item login-btn ${location.pathname === '/login' ? 'active' : ''}`}>
        Вход
      </Link>
    </nav>
  );
};

function App() {
  return (
    <BrowserRouter>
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