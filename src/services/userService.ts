import { API_BASE_URL, getAuthHeaders } from '../config/api';

export const userService = {
  getAllUsers: async () => {
    const response = await fetch(`${API_BASE_URL}/users`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy danh sách người dùng thất bại');
    }
    return Array.isArray(data) ? data : (data.users || data.data || []);
  },

  updateUser: async (id: string, updateData: { role?: string; status?: string }) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(updateData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Cập nhật thông tin người dùng thất bại');
    }
    return data.user;
  },

  deleteUser: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/users/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Xóa người dùng thất bại');
    }
    return data;
  }
};
export default userService;
