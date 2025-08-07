import React, { useState, useEffect } from 'react';
import { 
  Card, 
  Button, 
  Badge, 
  Row, 
  Col, 
  Form, 
  InputGroup,
  Spinner,
  Alert,
  Modal
} from 'react-bootstrap';
import { Link } from 'react-router-dom';
import taskService from '../services/taskService';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterStatus, setFilterStatus] = useState('');
  const [filterKeyword, setFilterKeyword] = useState('');
  const [statuses, setStatuses] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState(null);

  useEffect(() => {
    loadTasks();
    loadStatuses();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getAllTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des tâches');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadStatuses = async () => {
    try {
      const data = await taskService.getAllStatuses();
      setStatuses(data);
    } catch (err) {
      console.error('Erreur lors du chargement des statuts:', err);
    }
  };

  const handleDelete = async () => {
    if (!taskToDelete) return;
    
    try {
      await taskService.deleteTask(taskToDelete.id);
      setTasks(tasks.filter(task => task.id !== taskToDelete.id));
      setShowDeleteModal(false);
      setTaskToDelete(null);
    } catch (err) {
      setError('Erreur lors de la suppression de la tâche');
    }
  };

  const confirmDelete = (task) => {
    setTaskToDelete(task);
    setShowDeleteModal(true);
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'PENDING': return 'warning';
      case 'IN_PROGRESS': return 'info';
      case 'DONE': return 'success';
      default: return 'secondary';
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

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = !filterStatus || task.status === filterStatus;
    const matchesKeyword = !filterKeyword || 
      task.title.toLowerCase().includes(filterKeyword.toLowerCase()) ||
      (task.description && task.description.toLowerCase().includes(filterKeyword.toLowerCase()));
    return matchesStatus && matchesKeyword;
  });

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
        <h1>📋 Mes Tâches</h1>
        <p className="text-muted">Gérez vos tâches et projets</p>
      </div>

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Section de filtres */}
      <div className="filter-section">
        <Row>
          <Col md={4}>
            <Form.Group>
              <Form.Label>Statut</Form.Label>
              <Form.Select 
                value={filterStatus} 
                onChange={(e) => setFilterStatus(e.target.value)}
              >
                <option value="">Tous les statuts</option>
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {getStatusDisplayName(status)}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
          </Col>
          <Col md={8}>
            <Form.Group>
              <Form.Label>Recherche</Form.Label>
              <InputGroup>
                <Form.Control
                  type="text"
                  placeholder="Rechercher par titre ou description..."
                  value={filterKeyword}
                  onChange={(e) => setFilterKeyword(e.target.value)}
                />
                <Button 
                  variant="outline-secondary" 
                  onClick={() => {
                    setFilterStatus('');
                    setFilterKeyword('');
                  }}
                >
                  🔄 Réinitialiser
                </Button>
              </InputGroup>
            </Form.Group>
          </Col>
        </Row>
      </div>

      {/* Liste des tâches */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <div>📝</div>
            <h4>Aucune tâche trouvée</h4>
            <p>
              {tasks.length === 0 
                ? "Vous n'avez pas encore de tâches. Commencez par en créer une !"
                : "Aucune tâche ne correspond à vos critères de recherche."
              }
            </p>
            {tasks.length === 0 && (
              <Button as={Link} to="/add" variant="primary">
                ➕ Créer ma première tâche
              </Button>
            )}
          </div>
        ) : (
          <Row>
            {filteredTasks.map(task => (
              <Col key={task.id} lg={4} md={6} className="mb-3">
                <Card className="task-card h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <Card.Title className="mb-0">{task.title}</Card.Title>
                      <Badge 
                        bg={getStatusBadgeVariant(task.status)}
                        className="status-badge"
                      >
                        {getStatusDisplayName(task.status)}
                      </Badge>
                    </div>
                    
                    {task.description && (
                      <Card.Text className="task-description">
                        {task.description}
                      </Card.Text>
                    )}
                    
                    {task.dueDate && (
                      <div className="task-date mb-3">
                        📅 Échéance: {new Date(task.dueDate).toLocaleDateString('fr-FR')}
                      </div>
                    )}
                    
                    <div className="task-actions">
                      <Button 
                        as={Link} 
                        to={`/edit/${task.id}`} 
                        variant="outline-primary" 
                        size="sm"
                      >
                        ✏️ Modifier
                      </Button>
                      <Button 
                        variant="outline-danger" 
                        size="sm"
                        onClick={() => confirmDelete(task)}
                      >
                        🗑️ Supprimer
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        )}
      </div>

      {/* Modal de confirmation de suppression */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirmer la suppression</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Êtes-vous sûr de vouloir supprimer la tâche "{taskToDelete?.title}" ?
          Cette action est irréversible.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Annuler
          </Button>
          <Button variant="danger" onClick={handleDelete}>
            Supprimer
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TaskList; 