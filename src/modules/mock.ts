export interface DevelopmentStage {
  id: number;
  stageName: string;
  stageDescription: string;
  costPerHour: number;
  maxTeamSize: number;
  image: string;
  video: string;
  likesCount: number;
}

const baseUrl = import.meta.env.BASE_URL; 

export const MOCK_STAGES: DevelopmentStage[] = [
  {
    id: 1,
    stageName: "Проектирование",
    stageDescription: "Разработка архитектуры ПО и технического задания",
    costPerHour: 1500,
    maxTeamSize: 3,
    image: `${baseUrl}default-image.jpg`, 
    video: `${baseUrl}default-video.mp4`, 
    likesCount: 12,
  },
  {
    id: 2,
    stageName: "Кодирование",
    stageDescription: "Написание исходного кода по спринтам",
    costPerHour: 2000,
    maxTeamSize: 5,
    image: `${baseUrl}default-image.jpg`, 
    video: `${baseUrl}default-video.mp4`, 
    likesCount: 8,
  },
  {
    id: 3,
    stageName: "Тестирование",
    stageDescription: "Ручное и автоматизированное тестирование модулей",
    costPerHour: 1200,
    maxTeamSize: 2,
    image: `${baseUrl}default-image.jpg`, 
    video: `${baseUrl}default-video.mp4`, 
    likesCount: 5,
  },
  {
    id: 4,
    stageName: "Внедрение",
    stageDescription: "Развертывание и сопровождение системы",
    costPerHour: 1800,
    maxTeamSize: 2,
    image: `${baseUrl}default-image.jpg`, 
    video: `${baseUrl}default-video.mp4`, 
    likesCount: 3,
  }
];