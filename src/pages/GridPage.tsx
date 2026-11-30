import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Container, Row, Col, Card, Button, Form, Spinner } from 'react-bootstrap';
import type { AppDispatch, RootState } from '../store';
import { getStagesList, setSearchValue } from '../slices/stagesSlice';
import axios from 'axios';

export const GridPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  
  const { stages, searchValue, loading } = useSelector((state: RootState) => state.stages);
  const isAuthenticated = useSelector((state: RootState) => state.user.isAuthenticated);

  useEffect(() => {
    dispatch(getStagesList());
  }, [dispatch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(getStagesList());
  };

  const handleDelete = async (id: number) => {
      if (window.confirm("Вы уверены, что хотите удалить этот этап?")) {
          try {
              await axios.delete(`/api/development_stages/${id}`, { withCredentials: true });
              dispatch(getStagesList()); // Обновляем список
          } catch (error) {
              alert("Ошибка при удалении (возможно, это не ваш этап)");
          }
      }
  };

  const handleLike = async (id: number, currentLikes: number) => {
      try {
          // Отправляем лайк (1 - поставить, 0 - убрать, пока ставим всегда 1 для простоты)
          await axios.post(`/api/development_stages/${id}/like`, { value: 1 }, { withCredentials: true });
          dispatch(getStagesList()); // Обновляем список, чтобы увидеть новый счетчик
      } catch (error) {
          alert("Ошибка при лайке");
      }
  };

  return (
    <Container className="mt-3">
      <h2>Плитка этапов</h2>
      
      <Form onSubmit={handleSearch} className="mb-4 d-flex gap-2">
        <Form.Control
          type="text"
          placeholder="Поиск по названию этапа..."
          value={searchValue}
          onChange={(e) => dispatch(setSearchValue(e.target.value))}
        />
        <Button variant="danger" type="submit">Найти</Button>
      </Form>

      {loading && <Spinner animation="border" />}

      <Row xs={1} md={2} className="g-4">
        {stages.map((stage: any) => (
          <Col key={stage.id}>
            <Card>
              {/* Если картинки нет (или это мок с битой ссылкой), показываем заглушку */}
              <Card.Img 
                variant="top" 
                src={stage.image || 'https://via.placeholder.com/300x200?text=No+Image'} 
                style={{ height: '200px', objectFit: 'cover' }}
              />
              <Card.Body>
                <Card.Title>{stage.stageName}</Card.Title>
                <Card.Text>{stage.stageDescription}</Card.Text>
                <Card.Text><strong>Цена:</strong> {stage.costPerHour} ₽/час</Card.Text>
                <Card.Text><strong>Команда:</strong> до {stage.maxTeamSize} чел.</Card.Text>
                
                {/* КНОПКИ: Видны только авторизованным */}
                {isAuthenticated && (
                  <div className="d-flex gap-2">
                    <Button variant="outline-danger" size="sm" onClick={() => handleLike(stage.id, stage.likesCount)}>
                      ❤️ {stage.likesCount || 0}
                    </Button>
                    <Button variant="outline-secondary" size="sm" onClick={() => handleDelete(stage.id)}>Удалить</Button>
                  </div>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      
      {stages.length === 0 && !loading && (
        <p className="text-center mt-4">Ничего не найдено :(</p>
      )}
    </Container>
  );
};