import axios from 'axios';

const HARD_CODED_URL = "https://todo-list-service-oh3x.onrender.com";

const apiClient = axios.create({
  baseURL: HARD_CODED_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Example: Fetch all tasks
export const fetchTasks = async () => {
  const response = await apiClient.get('/api/tasks');
  return response.data;
};

// Example: Add a new task
export const addTask = async (taskData) => {
  const response = await apiClient.post('/api/tasks', taskData);
  return response.data;
};

export default apiClient;
