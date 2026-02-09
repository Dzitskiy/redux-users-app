import axios from 'axios';
import { API_URL } from '../utils/constants';

const api = axios.create({
  baseURL: API_URL,
  timeout: 5000,
});

export const userAPI = {
  getUsers: () => api.get('/users'),
  getUserById: (id: number) => api.get(`/users/${id}`),
};

export default api;