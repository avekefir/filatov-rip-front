import { useState } from 'react';
import { MOCK_STAGES, type DevelopmentStage } from '../modules/mock';

export const GridPage = () => {
  const [searchInput, setSearchInput] = useState('');
  const [displayedStages, setDisplayedStages] = useState<DevelopmentStage[]>(MOCK_STAGES);

  const handleSearch = () => {
    if (!searchInput.trim()) {
      setDisplayedStages(MOCK_STAGES);
      return;
    }
    const filtered = MOCK_STAGES.filter(stage => 
      stage.stageName.toLowerCase().includes(searchInput.toLowerCase())
    );
    setDisplayedStages(filtered);
  };

  return (
    <div className="p-3">
      <h2 className="text-center mb-3">Этапы разработки</h2>
      
      {/* Фильтр по кнопке */}
      <div className="d-flex mb-3">
        <input 
          type="text" 
          className="form-control me-2" 
          placeholder="Поиск по названию..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
        />
        <button className="btn btn-danger" onClick={handleSearch}>
          Искать
        </button>
      </div>

      {/* Сетка карточек (2 колонки) */}
      <div className="row g-2">
        {displayedStages.map(stage => (
          <div className="col-6" key={stage.id}>
            <div className="card h-100 shadow-sm">
              <img src={stage.image} className="card-img-top" alt={stage.stageName} style={{ height: '100px', objectFit: 'cover' }} />
              <div className="card-body p-2">
                <h6 className="card-title m-0">{stage.stageName}</h6>
                <small className="text-muted d-block">❤️ {stage.likesCount}</small>
                <small className="fw-bold">{stage.costPerHour} ₽/ч</small>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {displayedStages.length === 0 && (
        <p className="text-center text-muted mt-4">Ничего не найдено</p>
      )}
    </div>
  );
};