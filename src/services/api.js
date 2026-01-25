import axios from 'axios';

const LOCAL_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4001/api';
const AUTH_API_URL = import.meta.env.VITE_AUTH_API_URL || 'http://161.118.173.163:4000/api';

// Local API instance (for habits and notes)
const api = axios.create({
  baseURL: LOCAL_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API instance (deployed server)
const authApi = axios.create({
  baseURL: AUTH_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to local API requests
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

// Add token to auth API requests
authApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Auth APIs (using deployed server)
export const authAPI = {
  register: (data) => authApi.post('/auth/signup', data),
  login: (data) => authApi.post('/auth/login', data),
  getMe: () => authApi.get('/auth/me'),
  updateProfile: (data) => authApi.put('/users/profile', data),
  changePassword: (data) => authApi.put('/users/password', data),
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
