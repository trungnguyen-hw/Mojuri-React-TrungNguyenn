import { API_BASE_URL, getAuthHeaders } from '../config/api';

export const orderService = {
  getAllOrders: async () => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy danh sách đơn hàng thất bại');
    }
    return Array.isArray(data) ? data : (data.orders || data.data || []);
  },
  
  createOrder: async (orderData: any) => {
    const response = await fetch(`${API_BASE_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Đặt hàng thất bại');
    }
    return data;
  },
  
  getOrderById: async (id: string) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
      method: 'GET',
      headers: getAuthHeaders()
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Lấy chi tiết đơn hàng thất bại');
    }
    return data;
  },
  
  updateOrderStatus: async (id: string, status: string) => {
    const response = await fetch(`${API_BASE_URL}/orders/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Cập nhật trạng thái đơn hàng thất bại');
    }
    return data.order;
  }
};
export default orderService;
