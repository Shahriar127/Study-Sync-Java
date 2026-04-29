import axios from 'axios';

const API_URL = 'http://localhost:8082/api/notifications';

// Get auth token from localStorage
const getAuthToken = () => {
  const authState = JSON.parse(localStorage.getItem('authState') || '{}');
  return authState.token;
};

// Create axios instance with authorization
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to every request
api.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getNotifications = async () => {
  return api.get('/');
};

export const getUnreadNotifications = async () => {
  return api.get('/unread');
};

export const getUnreadCount = async () => {
  return api.get('/unread/count');
};

export const markNotificationAsRead = async (notificationId) => {
  return api.put(`/${notificationId}/read`);
};

export const markAllAsRead = async () => {
  return api.put('/read-all');
};

export const deleteNotification = async (notificationId) => {
  return api.delete(`/${notificationId}`);
};
