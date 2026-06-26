import { API_BASE_URL, getAuthHeaders } from '../config/api';

export const authService = {
  login: async (credentials: any) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Đăng nhập thất bại');
    }
    
    // Save to localStorage
    if (data.token) {
      localStorage.setItem('mojuri_token', data.token);
      localStorage.setItem('mojuri_user', JSON.stringify(data.user));
    }
    return data;
  },
  
  register: async (userData: any) => {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Đăng ký thất bại');
    }
    
    // Save to localStorage
    if (data.token) {
      localStorage.setItem('mojuri_token', data.token);
      localStorage.setItem('mojuri_user', JSON.stringify(data.user));
    }
    return data;
  },
  
  getMe: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      localStorage.removeItem('mojuri_token');
      localStorage.removeItem('mojuri_user');
      throw new Error(data.message || 'Không thể xác thực token');
    }
    return data.user;
  },
  
  logout: () => {
    localStorage.removeItem('mojuri_token');
    localStorage.removeItem('mojuri_user');
  },
  
  getCurrentUser: () => {
    const userStr = localStorage.getItem('mojuri_user');
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  },
  
  getToken: () => {
    return localStorage.getItem('mojuri_token');
  }
};
export default authService;
