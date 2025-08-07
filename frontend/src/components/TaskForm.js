import React, { useState, useEffect } from 'react';
import { 
  Form, 
  Button, 
  Card, 
  Alert, 
  Spinner,
  Row,
  Col
} from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';
import taskService from '../services/taskService';

const TaskForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'PENDING',
    dueDate: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [statuses, setStatuses] = useState([]);

  useEffect(() => {
    loadStatuses();
    if (isEditing) {
      loadTask();
    }
  }, [id]);

  const loadStatuses = async () => {
    try {
      const data = await taskService.getAllStatuses();
      setStatuses(data);
    } catch (err) {
      console.error('Erreur lors du chargement des statuts:', err);
    }
  };

  const loadTask = async () => {
    try {
      setLoading(true);
      const task = await taskService.getTaskById(id);
      setFormData({
        title: task.title || '',
        description: task.description || '',
        status: task.status || 'PENDING',
        dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
      });
    } catch (err) {
      setError('Erreur lors du chargement de la tâche');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title.trim()) {
      setError('Le titre est obligatoire');
      return;
    }

    try {
      setSaving(true);
      setError(null);

      const taskData = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        dueDate: formData.dueDate || null
      };

      if (isEditing) {
        await taskService.updateTask(id, taskData);
      } else {
        await taskService.createTask(taskData);
      }

      navigate('/');
    } catch (err) {
      setError('Erreur lors de la sauvegarde de la tâche');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const getStatusDisplayName = (status) => {
    switch (status) {
      case 'PENDING': return 'En attente';
      case 'IN_PROGRESS': return 'En cours';
      case 'DONE': return 'Terminé';
      default: return status;
    }
  };

  if (loading) {
    return (
      <div className="loading-spinner">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Chargement...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>{isEditing ? '✏️ Modifier la tâche' : '➕ Nouvelle tâche'}</h1>
        <p className="text-muted">
          {isEditing ? 'Modifiez les détails de votre tâche' : 'Créez une nouvelle tâche'}
        </p>
      </div>

      <Row className="justify-content-center">
        <Col lg={8}>
          <Card className="task-form">
            {error && (
              <Alert variant="danger" dismissible onClose={() => setError(null)}>
                {error}
              </Alert>
            )}

            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label>Titre *</Form.Label>
                <Form.Control
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Entrez le titre de la tâche"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Décrivez votre tâche (optionnel)"
                />
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Statut *</Form.Label>
                    <Form.Select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      required
                    >
                      {statuses.map(status => (
                        <option key={status} value={status}>
                          {getStatusDisplayName(status)}
                        </option>
                      ))}
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Date d'échéance</Form.Label>
                    <Form.Control
                      type="date"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleInputChange}
                    />
                  </Form.Group>
                </Col>
              </Row>

              <div className="d-flex gap-2 justify-content-end">
                <Button 
                  variant="outline-secondary" 
                  onClick={() => navigate('/')}
                  disabled={saving}
                >
                  Annuler
                </Button>
                <Button 
                  type="submit" 
                  variant="primary"
                  disabled={saving}
                >
                  {saving ? (
                    <>
                      <Spinner
                        as="span"
                        animation="border"
                        size="sm"
                        role="status"
                        aria-hidden="true"
                        className="me-2"
                      />
                      Sauvegarde...
                    </>
                  ) : (
                    <>
                      {isEditing ? '💾 Mettre à jour' : '💾 Créer la tâche'}
                    </>
                  )}
                </Button>
              </div>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default TaskForm; 