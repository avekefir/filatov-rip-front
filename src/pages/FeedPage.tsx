// src/pages/FeedPage.tsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { MOCK_STAGES } from '../modules/mock';

export const FeedPage = () => {
  const [stage, setStage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Состояния для фолбэка (если бэкенд упал)
  const [isMock, setIsMock] = useState(false);
  const [mockIndex, setMockIndex] = useState(0);

  // Загружаем первую карточку при открытии страницы
  useEffect(() => {
    fetchStage();
  }, []);

  const fetchStage = async (id?: number, next?: boolean) => {
    setLoading(true);
    try {
      let url = '/api/development_stages/feed';
      // Если есть id, формируем запрос на следующую карточку
      if (id) {
        url += `?id=${id}${next ? '&next=true' : ''}`;
      }
      
      const response = await axios.get(url, { withCredentials: true });
      setStage(response.data);
      setIsMock(false);
    } catch (error) {
      console.error("Бэкенд недоступен, переключаемся на моки:", error);
      // ФОЛБЭК: Если бэкенд лежит, берем моки
      setStage(MOCK_STAGES[0]);
      setIsMock(true);
      setMockIndex(0);
    } finally {
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (isMock) {
      // Логика листания моков
      const nextIdx = (mockIndex + 1) % MOCK_STAGES.length;
      setStage(MOCK_STAGES[nextIdx]);
      setMockIndex(nextIdx);
    } else if (stage) {
      // Запрос следующей карточки с бэкенда
      fetchStage(stage.id, true);
    }
  };

  // Функция для правильного отображения путей из MinIO
  const getMediaUrl = (path: string) => {
    if (!path) return '';
    // Если это внешняя ссылка (http) или локальный файл (начинается с /), возвращаем как есть
    if (path.startsWith('http') || path.startsWith('/')) return path;
    // Иначе это файл из MinIO
    return `http://localhost:9000/dev-stages/${path}`;
  };

  if (loading) return <div className="feed-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>Загрузка...</div>;
  if (!stage) return <div className="feed-container">В ленте пока нет карточек</div>;

  return (
    <div className="feed-container">
      {/* Если есть видео - показываем его, иначе картинку */}
      {stage.video ? (
        <video 
          src={getMediaUrl(stage.video)} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="feed-video" 
        />
      ) : (
        <img 
          src={getMediaUrl(stage.image)} 
          alt={stage.stageName} 
          className="feed-video" 
          style={{ objectFit: 'cover' }} 
        />
      )}
      
      <div className="feed-overlay">
        <div className="feed-info">
          <h2>{stage.stageName}</h2>
          <p>{stage.stageDescription || 'Описание отсутствует'}</p>
        </div>
        
        <div className="feed-actions">
          <div className="feed-fields">
            <span>{stage.costPerHour || 0} ₽/ч</span>
            <span>{stage.maxTeamSize || 0} чел</span>
          </div>
          
          <div className="likes-circle">
            <span className="heart">❤️</span>
            <span>{stage.likesCount || 0}</span>
          </div>
          
          <button className="next-btn" onClick={handleNext}>
            ➜
          </button>
        </div>
      </div>
    </div>
  );
};