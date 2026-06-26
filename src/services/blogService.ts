import { API_BASE_URL, getAuthHeaders } from '../config/api';

export const blogService = {
  getAllBlogs: async () => {
    // We pass headers to let admin see drafts if they are logged in
    const response = await fetch(`${API_BASE_URL}/blogs`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy danh sách bài viết thất bại');
    }
    return Array.isArray(data) ? data : (data.blogs || data.data || []);
  },
  
  getBlogById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy chi tiết bài viết thất bại');
    }
    return data;
  },
  
  createBlog: async (blogData: any) => {
    const response = await fetch(`${API_BASE_URL}/blogs`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(blogData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Thêm bài viết thất bại');
    }
    return data.blog;
  },
  
  updateBlog: async (id: string, blogData: any) => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(blogData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Cập nhật bài viết thất bại');
    }
    return data.blog;
  },
  
  deleteBlog: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Xóa bài viết thất bại');
    }
    return data;
  }
};
export default blogService;
