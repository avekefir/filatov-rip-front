import { useState } from 'react';
import { MOCK_STAGES } from '../modules/mock';

export const FeedPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const stage = MOCK_STAGES[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % MOCK_STAGES.length);
  };

  return (
    <div className="feed-container">
      <video 
        src={stage.video} 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="feed-video" 
      />
      
      <div className="feed-overlay">
        <div className="feed-info">
          <h2>{stage.stageName}</h2>
          <p>{stage.stageDescription}</p>
        </div>
        
        <div className="feed-actions">
          <div className="feed-fields">
            <span>{stage.costPerHour} ₽/ч</span>
            <span>{stage.maxTeamSize} чел</span>
          </div>
          
          <div className="likes-circle">
            <span className="heart">❤️</span>
            <span>{stage.likesCount}</span>
          </div>
          
          <button className="next-btn" onClick={handleNext}>
            ➜
          </button>
        </div>
      </div>
    </div>
  );
};