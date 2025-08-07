import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api/tasks';

// Add axios interceptor for debugging
axios.interceptors.request.use(request => {
  console.log('Starting Request:', request);
  return request;
});

axios.interceptors.response.use(
    response => {
      console.log('Response:', response);
      return response;
    },
    error => {
      console.error('Response Error:', error.response || error);
      return Promise.reject(error);
    }
);

const taskService = {
  // Récupérer toutes les tâches
  getAllTasks: async () => {
    try {
      console.log('Calling getAllTasks...');
      const response = await axios.get(API_BASE_URL);
      console.log('getAllTasks response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des tâches:', error);
      throw error;
    }
  },

  // Récupérer une tâche par ID
  getTaskById: async (id) => {
    try {
      console.log('Calling getTaskById with id:', id);
      const response = await axios.get(`${API_BASE_URL}/${id}`);
      console.log('getTaskById response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération de la tâche:', error);
      throw error;
    }
  },

  // Créer une nouvelle tâche
  createTask: async (taskData) => {
    try {
      console.log('Calling createTask with data:', taskData);
      const response = await axios.post(API_BASE_URL, taskData);
      console.log('createTask response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la création de la tâche:', error);
      throw error;
    }
  },

  // Mettre à jour une tâche
  updateTask: async (id, taskData) => {
    try {
      console.log('Calling updateTask with id:', id, 'data:', taskData);
      const response = await axios.put(`${API_BASE_URL}/${id}`, taskData);
      console.log('updateTask response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la mise à jour de la tâche:', error);
      throw error;
    }
  },

  // Supprimer une tâche
  deleteTask: async (id) => {
    try {
      console.log('Calling deleteTask with id:', id);
      await axios.delete(`${API_BASE_URL}/${id}`);
      console.log('deleteTask completed successfully');
      return true;
    } catch (error) {
      console.error('Erreur lors de la suppression de la tâche:', error);
      throw error;
    }
  },

  // Récupérer tous les statuts
  getAllStatuses: async () => {
    try {
      console.log('Calling getAllStatuses...');
      const response = await axios.get(`${API_BASE_URL}/statuses`);
      console.log('getAllStatuses response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Erreur lors de la récupération des statuts:', error);
      throw error;
    }
  }
};

export default taskService;
