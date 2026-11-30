import React, { useState } from 'react';
import { Form, Button, Alert, Container } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";

// Импортируем типы через import type
import type { AppDispatch, RootState } from '../../store';
import { loginUserAsync } from '../../slices/userSlice';


const LoginPage: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    // Локальное состояние для полей формы
    const [formData, setFormData] = useState({ username: '', password: '' });
    // Достаем ошибку из Redux
    const error = useSelector((state: RootState) => state.user.error);
    // Флаг загрузки (чтобы блокировать кнопку во время запроса)
    const loading = useSelector((state: RootState) => state.user.loading);

    // Используем React.ChangeEvent вместо простого ChangeEvent
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // Используем React.FormEvent вместо простого FormEvent
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (formData.username && formData.password) {
            const resultAction = await dispatch(loginUserAsync(formData));
            if (loginUserAsync.fulfilled.match(resultAction)) {
                navigate('/'); 
            }
        }
    };

    return (
        <Container style={{ maxWidth: '400px', marginTop: '100px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Вход в систему</h2>
            
            {/* Если есть ошибка, показываем красный алерт */}
            {error && <Alert variant="danger">{error}</Alert>}
            
            <Form onSubmit={handleSubmit}>
                <Form.Group controlId="username" style={{ marginBottom: '15px' }}>
                    <Form.Label>Имя пользователя</Form.Label>
                    <Form.Control
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        placeholder="Введите логин"
                        required
                    />
                </Form.Group>
                
                <Form.Group controlId="password" style={{ marginBottom: '20px' }}>
                    <Form.Label>Пароль</Form.Label>
                    <Form.Control
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        placeholder="Введите пароль"
                        required
                    />
                </Form.Group>
                
                <Button variant="primary" type="submit" style={{ width: '100%' }} disabled={loading}>
                    {loading ? 'Загрузка...' : 'Войти'}
                </Button>
            </Form>
        </Container>
    );
};

export default LoginPage;