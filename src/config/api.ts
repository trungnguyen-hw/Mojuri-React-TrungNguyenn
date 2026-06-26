// API Configuration for Mojuri Frontend

export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Helper to get authorization headers
export const getAuthHeaders = () => {
  const token = localStorage.getItem('mojuri_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { 'Authorization': `Bearer ${token}` } : {})
  };
};
