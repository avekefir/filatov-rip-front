// src/pages/AddPage.tsx
import React, { useState } from 'react';
import { Container, Form, Button, Image, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store';
import axios from 'axios';

export const AddPage: React.FC = () => {
    const navigate = useNavigate();
    const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);

    const [draftId, setDraftId] = useState<number | null>(null);

    // Поля Шага 1
    const [stageName, setStageName] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [videoFile, setVideoFile] = useState<File | null>(null);
    
    // Превью только для картинки
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    // Поля Шага 2
    const [stageDescription, setStageDescription] = useState('');
    const [costPerHour, setCostPerHour] = useState('');
    const [maxTeamSize, setMaxTeamSize] = useState('');

    const [loading, setLoading] = useState(false);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    // Убрали создание видео-превью, оставили только сохранение файла
    const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setVideoFile(file);
        }
    };

    const handleCreateDraft = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!isAuthenticated) return alert("Войдите в систему!");

        setLoading(true);
        try {
            const formData = new FormData();
            formData.append('stageName', stageName);
            if (imageFile) formData.append('image', imageFile);
            if (videoFile) formData.append('video', videoFile);

            const response = await axios.post('/api/development_stages', formData, {
                withCredentials: true,
            });

            setDraftId(response.data.id);
        } catch (error) {
            console.error("Ошибка при создании черновика:", error);
            alert("Не удалось создать черновик.");
        } finally {
            setLoading(false);
        }
    };

    const handlePublish = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!draftId) return;

        setLoading(true);
        try {
            await axios.put(`/api/development_stages/${draftId}/publish`, {
                stageDescription,
                costPerHour: Number(costPerHour),
                maxTeamSize: Number(maxTeamSize)
            }, {
                withCredentials: true,
            });

            alert("Этап успешно опубликован!");
            navigate('/grid'); 
        } catch (error) {
            console.error("Ошибка при публикации:", error);
            alert("Не удалось опубликовать этап.");
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated) {
        return <Container className="mt-5 text-center"><h3>Войдите, чтобы добавлять этапы.</h3></Container>;
    }

    return (
        <Container className="mt-3" style={{ maxWidth: '600px' }}>
            <h2 className="mb-4">Добавление этапа {draftId ? "(Шаг 2)" : "(Шаг 1)"}</h2>
            
            {/* --- РЕНДЕР ШАГА 1 --- */}
            {!draftId && (
                <Form onSubmit={handleCreateDraft}>
                    <Form.Group className="mb-3">
                        <Form.Label>Название этапа *</Form.Label>
                        <Form.Control 
                            type="text" 
                            value={stageName} 
                            onChange={(e) => setStageName(e.target.value)} 
                            required 
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Изображение</Form.Label>
                        <Form.Control type="file" accept="image/*" onChange={handleImageChange} />
                        {/* Превью картинки осталось */}
                        {imagePreview && (
                            <div className="mt-3">
                                <Image src={imagePreview} thumbnail style={{ maxHeight: '200px' }} />
                            </div>
                        )}
                    </Form.Group>
                    
                    <Form.Group className="mb-3">
                        <Form.Label>Видео (необязательно)</Form.Label>
                        <Form.Control type="file" accept="video/*" onChange={handleVideoChange} />
                        {/* Убрали видеоплеер из превью */}
                    </Form.Group>

                    <Button variant="danger" type="submit" disabled={loading} className="w-100">
                        {loading ? 'Создание...' : 'Далее'}
                    </Button>
                </Form>
            )}

            {/* --- РЕНДЕР ШАГА 2 --- */}
            {draftId && (
                <>
                    <Card className="mb-4 shadow-sm bg-light">
                        <Card.Body>
                            <h5 className="mb-3 border-bottom pb-2">Данные черновика:</h5>
                            <p><strong>Название:</strong> {stageName}</p>
                            
                            {imagePreview && (
                                <div className="mb-3">
                                    <strong className="d-block mb-1">Изображение:</strong>
                                    <Image src={imagePreview} thumbnail style={{ maxHeight: '150px' }} />
                                </div>
                            )}
                            
                            {/* Вместо видеоплеера просто показываем текст, если видео выбрано */}
                            {videoFile && (
                                <p className="text-success mb-0">
                                    <strong>Видео:</strong> прикреплено ({videoFile.name})
                                </p>
                            )}
                        </Card.Body>
                    </Card>

                    <Form onSubmit={handlePublish}>
                        <h5 className="mb-3 border-bottom pb-2">Заполните остальные данные:</h5>
                        
                        <Form.Group className="mb-3">
                            <Form.Label>Описание (минимум 5 символов)</Form.Label>
                            <Form.Control 
                                as="textarea" 
                                rows={3} 
                                value={stageDescription} 
                                onChange={(e) => setStageDescription(e.target.value)} 
                                required
                                minLength={5} 
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Цена (₽/час)</Form.Label>
                            <Form.Control 
                                type="number" 
                                value={costPerHour} 
                                onChange={(e) => setCostPerHour(e.target.value)} 
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-4">
                            <Form.Label>Размер команды</Form.Label>
                            <Form.Control 
                                type="number" 
                                value={maxTeamSize} 
                                onChange={(e) => setMaxTeamSize(e.target.value)} 
                                required
                            />
                        </Form.Group>

                        <Button variant="danger" type="submit" disabled={loading} className="w-100">
                            {loading ? 'Публикация...' : 'Опубликовать'}
                        </Button>
                    </Form>
                </>
            )}
        </Container>
    );
};