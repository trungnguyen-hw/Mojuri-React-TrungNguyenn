import { API_BASE_URL, getAuthHeaders } from '../config/api';

export const contactService = {
  getAllContacts: async () => {
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy danh sách liên hệ thất bại');
    }
    return Array.isArray(data) ? data : (data.contacts || data.data || []);
  },
  
  createContact: async (contactData: any) => {
    const response = await fetch(`${API_BASE_URL}/contacts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contactData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Gửi liên hệ thất bại');
    }
    return data.contact;
  },
  
  updateContactStatus: async (id: string, status: string) => {
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Cập nhật trạng thái liên hệ thất bại');
    }
    return data.contact;
  },
  
  deleteContact: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/contacts/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Xóa liên hệ thất bại');
    }
    return data;
  }
};
export default contactService;
