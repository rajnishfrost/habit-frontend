import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth APIs
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  changePassword: (data) => api.put('/auth/change-password', data),
  updateTheme: (theme) => api.put('/auth/theme', { theme }),
};

// Habit APIs
export const habitAPI = {
  getAll: (date) => api.get(`/habits${date ? `?date=${date}` : ''}`),
  create: (data) => api.post('/habits', data),
  update: (id, data) => api.put(`/habits/${id}`, data),
  toggle: (id, date) => api.put(`/habits/${id}/toggle`, { date }),
  delete: (id, date) => api.delete(`/habits/${id}${date ? `?date=${date}` : ''}`),
  archive: (id) => api.put(`/habits/${id}/archive`),
  reorder: (habitOrders, date) => api.put('/habits/reorder', { habitOrders, date }),
  getStats: () => api.get('/habits/stats'),
};

// Note APIs
export const noteAPI = {
  getAll: () => api.get('/notes'),
  create: (data) => api.post('/notes', data),
  update: (id, data) => api.put(`/notes/${id}`, data),
  delete: (id) => api.delete(`/notes/${id}`),
};

export default api;
