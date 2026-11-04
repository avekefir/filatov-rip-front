import { type DevelopmentStage } from '../modules/mock';

interface Props {
  stage: DevelopmentStage;
}

export const StageCard = ({ stage }: Props) => {
  return (
    <div className="card h-100 shadow-sm">
      <img 
        src={stage.image || "/default-image.jpg"} 
        className="card-img-top" 
        alt={stage.stageName} 
        style={{ height: '100px', objectFit: 'cover' }} 
      />
      <div className="card-body p-2">
        <h6 className="card-title m-0">{stage.stageName}</h6>
        <small className="text-muted d-block">❤️ {stage.likesCount}</small>
        <small className="fw-bold">{stage.costPerHour} ₽/ч</small>
      </div>
    </div>
  );
};