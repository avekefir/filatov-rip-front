// src/pages/FeedPage.tsx
import { useState, useEffect } from 'react';
import axios from 'axios';
import { MOCK_STAGES } from '../modules/mock';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';

export const FeedPage = () => {
  const [stage, setStage] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  
  // Состояния для фолбэка (если бэкенд упал)
  const [isMock, setIsMock] = useState(false);
  const [mockIndex, setMockIndex] = useState(0);

  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated); 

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

    // ФУНКЦИЯ ЛАЙКА
  const handleLike = async () => {
    if (!isAuthenticated) {
      alert("Войдите в систему, чтобы ставить лайки!");
      return;
    }
    if (!stage || isMock) return; 

    // Проверяем, лайкнул ли уже (1 - да, 0 - нет)
    const isCurrentlyLiked = stage.isLikedByMe === 1;
    
    // Если лайк уже стоит, отправляем 0, чтобы убрать. Если нет - 1, чтобы поставить.
    const likeValue = isCurrentlyLiked ? 0 : 1;

    // 1. Мгновенно обновляем UI (оптимистично)
    setStage((prev: any) => ({
      ...prev,
      isLikedByMe: likeValue, // Меняем 0 на 1 или 1 на 0
      likesCount: prev.likesCount + (likeValue === 1 ? 1 : -1) // +1 или -1 к счетчику
    }));

    // 2. Отправляем на бэкенд
    try {
      await axios.post(`/api/development_stages/${stage.id}/like`, 
        { value: likeValue }, 
        { withCredentials: true }
      );
    } catch (error) {
      console.error("Ошибка при лайке:", error);
      // Если сервер выдал ошибку, откатываем изменения (возвращаем как было)
      setStage((prev: any) => ({
        ...prev,
        isLikedByMe: isCurrentlyLiked ? 1 : 0,
        likesCount: prev.likesCount - (likeValue === 1 ? 1 : -1)
      }));
      alert("Не удалось поставить лайк. Проверьте консоль.");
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
    // Если бэкенд вернул localhost:9000, заменяем на наш прокси /minio
    if (path.includes('localhost:9000')) {
      return path.replace('http://localhost:9000', '/minio');
    }
    // Если путь локальный (моки)
    if (path.startsWith('http') || path.startsWith('/')) return path;
    // Если путь относительный
    return `/minio/${path}`;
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

          <button 
            className="likes-circle" 
            onClick={handleLike}
            style={{ 
              cursor: isAuthenticated ? 'pointer' : 'default',
              border: 'none',
              background: 'transparent',
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              color: stage.isLikedByMe === 1 ? '#ff4757' : 'white', 
              fontSize: '1.2rem'
            }}
          >
            <span className="heart">
              {stage.isLikedByMe === 1 ? '❤️' : '🤍'} 
            </span>
            <span style={{ color: 'white' }}>{stage.likesCount || 0}</span>
          </button>
          <button className="next-btn" onClick={handleNext}>
            ➜
          </button>
        </div>
      </div>
    </div>
  );
};