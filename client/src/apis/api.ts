import axios from 'axios';
import type { ITask } from '../interfaces/task.interface';

const api = axios.create({
  baseURL: 'http://localhost:5000',
});

export const fetchTasks = async () => {
  const response = await api.get('/tasks');
  return response.data;
};

export const createTask = async (task: ITask) => {
  const response = await api.post('/tasks', task);
  return response.data;
};

export default api;