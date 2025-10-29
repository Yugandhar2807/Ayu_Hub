import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = Cookies.get('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Services
export const authService = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (email, password, name) => api.post('/auth/register', { email, password, name }),
};

// Patient Services
export const patientService = {
  getAll: () => api.get('/patients'),
  getById: (id) => api.get(`/patients/${id}`),
  create: (data) => api.post('/patients', data),
  update: (id, data) => api.put(`/patients/${id}`, data),
  delete: (id) => api.delete(`/patients/${id}`),
};

// Food Database Services
export const foodService = {
  getAll: () => api.get('/foods'),
  search: (query) => api.get(`/foods/search?q=${query}`),
  getById: (id) => api.get(`/foods/${id}`),
  filter: (filters) => api.post('/foods/filter', filters),
};

// Diet Chart Services
export const dietService = {
  generate: (patientId) => api.post(`/diet-charts/generate/${patientId}`),
  getByPatient: (patientId) => api.get(`/diet-charts/patient/${patientId}`),
  getById: (id) => api.get(`/diet-charts/${id}`),
  exportPDF: (id) => api.get(`/diet-charts/${id}/export-pdf`, { responseType: 'blob' }),
};

// AI Recommendations
export const aiService = {
  getRecommendations: (patientId) => api.post(`/ai/recommendations/${patientId}`),
  getMealSuggestions: (data) => api.post('/ai/meal-suggestions', data),
};

export default api;
