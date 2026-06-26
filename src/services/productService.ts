import { API_BASE_URL, getAuthHeaders } from '../config/api';

export const productService = {
  getAllProducts: async (filters?: { category?: string; search?: string; sort?: string }) => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.sort) params.append('sort', filters.sort);
    
    const url = `${API_BASE_URL}/products?${params.toString()}`;
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy danh sách sản phẩm thất bại');
    }
    return Array.isArray(data) ? data : (data.products || data.data || []);
  },
  
  getProductById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy thông tin sản phẩm thất bại');
    }
    return data;
  },
  
  createProduct: async (productData: any) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Thêm sản phẩm thất bại');
    }
    return data.product;
  },
  
  updateProduct: async (id: string, productData: any) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Cập nhật sản phẩm thất bại');
    }
    return data.product;
  },
  
  deleteProduct: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Xóa sản phẩm thất bại');
    }
    return data;
  }
};
export default productService;
