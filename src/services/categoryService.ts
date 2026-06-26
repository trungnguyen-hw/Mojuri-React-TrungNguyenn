import { API_BASE_URL, getAuthHeaders } from '../config/api';

export const categoryService = {
  getAllCategories: async () => {
    const response = await fetch(`${API_BASE_URL}/categories`);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy danh sách danh mục thất bại');
    }
    return Array.isArray(data) ? data : (data.categories || data.data || []);
  },
  
  createCategory: async (categoryData: any) => {
    const response = await fetch(`${API_BASE_URL}/categories`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(categoryData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Thêm danh mục thất bại');
    }
    return data.category;
  },
  
  updateCategory: async (id: string, categoryData: any) => {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(categoryData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Cập nhật danh mục thất bại');
    }
    return data.category;
  },
  
  deleteCategory: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/categories/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Xóa danh mục thất bại');
    }
    return data;
  }
};
export default categoryService;
