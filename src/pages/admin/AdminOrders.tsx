import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { type AdminOrder } from '../../data/adminData';
import { orderService } from '../../services/orderService';

export const AdminOrders: React.FC = () => {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Details Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);
  const [newStatus, setNewStatus] = useState<AdminOrder['status']>('Pending');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await orderService.getAllOrders();
      const mapped = data.map((o: any) => ({
        id: o._id || o.id,
        customerName: o.customerName,
        customerEmail: o.email,
        createdAt: o.createdAt,
        total: o.total,
        paymentMethod: o.paymentMethod,
        status: o.status || 'Pending',
        checkoutData: {
          address: o.address || '',
          phone: o.phone || ''
        },
        items: (o.items || []).map((item: any) => ({
          productId: item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: item.thumbnail || '/media/product/1.jpg'
        }))
      }));
      setOrders(mapped);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Lấy danh sách đơn hàng thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };

  const getOrderStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'Completed': return 'badge badge-success';
      case 'Processing': return 'badge badge-info';
      case 'Pending': return 'badge badge-warning';
      case 'Shipping': return 'badge badge-info';
      case 'Cancelled': return 'badge badge-danger';
      default: return 'badge';
    }
  };

  const getOrderStatusLabel = (status: string) => {
    switch (status) {
      case 'Completed': return 'Hoàn thành';
      case 'Processing': return 'Đang xử lý';
      case 'Pending': return 'Chờ xác nhận';
      case 'Shipping': return 'Đang giao hàng';
      case 'Cancelled': return 'Đã hủy';
      default: return status;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const openDetailsModal = (order: AdminOrder) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setIsModalOpen(true);
  };

  const handleUpdateStatusSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder) return;

    try {
      const updatedOrder = await orderService.updateOrderStatus(selectedOrder.id, newStatus);
      setOrders(prev => prev.map(o => o.id === selectedOrder.id ? { ...o, status: updatedOrder.status } : o));
      setSelectedOrder(prev => prev ? { ...prev, status: updatedOrder.status } : null);
      alert(`Đã cập nhật trạng thái đơn hàng sang: ${getOrderStatusLabel(newStatus)}`);
      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Cập nhật trạng thái đơn hàng thất bại.');
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Quản Lý Đơn Hàng</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Đơn hàng</span>
        </div>
      </div>

      {/* Orders Filter Card */}
      <div className="admin-card">
        <div className="card-body">
          <div className="filter-bar">
            <div className="filter-left">
              <div className="search-input-wrapper">
                <i className="fa fa-search"></i>
                <input 
                  type="text" 
                  placeholder="Tìm theo Mã đơn hàng hoặc Tên khách..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <select 
                className="select-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">Tất cả trạng thái</option>
                <option value="Pending">Chờ xác nhận</option>
                <option value="Processing">Đang xử lý</option>
                <option value="Shipping">Đang giao</option>
                <option value="Completed">Hoàn thành</option>
                <option value="Cancelled">Đã hủy</option>
              </select>
            </div>
          </div>

          {/* Orders Table */}
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Mã đơn hàng</th>
                  <th>Khách hàng</th>
                  <th>Ngày đặt</th>
                  <th>Tổng tiền</th>
                  <th>Thanh toán</th>
                  <th>Trạng thái</th>
                  <th style={{ width: '100px' }}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '30px' }}>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Đang tải đơn hàng...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-danger)' }}>
                      {error}
                    </td>
                  </tr>
                ) : filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order.id}>
                      <td><code style={{ fontWeight: 700, fontSize: '13px' }}>{order.id}</code></td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{order.customerName}</div>
                        <div style={{ fontSize: '11px', color: 'var(--admin-text-muted)' }}>{order.customerEmail}</div>
                      </td>
                      <td>{new Date(order.createdAt).toLocaleString('vi-VN')}</td>
                      <td><span style={{ fontWeight: 700, color: 'var(--admin-primary)' }}>{formatCurrency(order.total)}</span></td>
                      <td>{order.paymentMethod}</td>
                      <td>
                        <span className={getOrderStatusBadgeClass(order.status)}>
                          {getOrderStatusLabel(order.status)}
                        </span>
                      </td>
                      <td>
                        <button className="btn-admin-secondary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => openDetailsModal(order)}>
                          <i className="fa fa-eye" style={{ marginRight: '4px' }}></i> Chi tiết
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                      Không tìm thấy đơn hàng nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Order Details and Status Update Modal */}
      {isModalOpen && selectedOrder && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content" style={{ maxWidth: '700px' }}>
            <div className="modal-header">
              <h4>Chi Tiết Đơn Hàng: {selectedOrder.id}</h4>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>
            
            <div className="modal-body" style={{ paddingBottom: 0 }}>
              {/* Customer & Shipping Information */}
              <div className="admin-form-row" style={{ marginBottom: '20px', borderBottom: '1px solid var(--admin-border-color)', paddingBottom: '15px' }}>
                <div>
                  <h5 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700 }}>Thông tin khách hàng</h5>
                  <p style={{ margin: '4px 0', fontSize: '13px' }}><strong>Tên:</strong> {selectedOrder.customerName}</p>
                  <p style={{ margin: '4px 0', fontSize: '13px' }}><strong>Email:</strong> {selectedOrder.customerEmail}</p>
                  <p style={{ margin: '4px 0', fontSize: '13px' }}><strong>Phương thức:</strong> {selectedOrder.paymentMethod}</p>
                </div>
                <div>
                  <h5 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700 }}>Địa chỉ giao hàng</h5>
                  <p style={{ margin: '4px 0', fontSize: '13px', lineHeight: 1.4 }}>
                    {selectedOrder.checkoutData?.address || '123 Le Loi Street, District 1, HCMC, Vietnam'}
                  </p>
                  <p style={{ margin: '4px 0', fontSize: '13px' }}>
                    <strong>SĐT:</strong> {selectedOrder.checkoutData?.phone || '0912345678'}
                  </p>
                </div>
              </div>

              {/* Items List */}
              <h5 style={{ margin: '0 0 10px 0', fontSize: '14px', fontWeight: 700 }}>Sản phẩm đã mua</h5>
              <div className="table-responsive" style={{ maxHeight: '200px', overflowY: 'auto', marginBottom: '20px' }}>
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Ảnh</th>
                      <th>Sản phẩm</th>
                      <th>Đơn giá</th>
                      <th>Số lượng</th>
                      <th>Thành tiền</th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedOrder.items.map((item, idx) => (
                      <tr key={idx}>
                        <td>
                          <img src={item.image} alt={item.name} className="table-img" style={{ width: '40px', height: '40px' }} />
                        </td>
                        <td><span style={{ fontWeight: 600, fontSize: '13px' }}>{item.name}</span></td>
                        <td>{formatCurrency(item.price)}</td>
                        <td>{item.quantity}</td>
                        <td><span style={{ fontWeight: 600 }}>{formatCurrency(item.price * item.quantity)}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '20px', marginBottom: '20px', borderBottom: '1px solid var(--admin-border-color)', paddingBottom: '15px' }}>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--admin-text-muted)', fontSize: '13px' }}>Tổng phụ:</span>
                  <div style={{ fontSize: '16px', fontWeight: 700, marginTop: '4px' }}>{formatCurrency(selectedOrder.total - 15)}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--admin-text-muted)', fontSize: '13px' }}>Phí vận chuyển:</span>
                  <div style={{ fontSize: '16px', fontWeight: 700, marginTop: '4px' }}>$15.00</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ color: 'var(--admin-text-muted)', fontSize: '13px', fontWeight: 700 }}>TỔNG CỘNG:</span>
                  <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--admin-primary)', marginTop: '4px' }}>{formatCurrency(selectedOrder.total)}</div>
                </div>
              </div>
            </div>

            {/* Status Update Form */}
            <form onSubmit={handleUpdateStatusSubmit}>
              <div className="modal-body" style={{ paddingTop: 0 }}>
                <div className="admin-form-group" style={{ maxWidth: '300px' }}>
                  <label>Cập nhật trạng thái đơn hàng</label>
                  <select 
                    className="admin-form-control"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as any)}
                  >
                    <option value="Pending">Chờ xác nhận</option>
                    <option value="Processing">Đang xử lý</option>
                    <option value="Shipping">Đang giao hàng</option>
                    <option value="Completed">Hoàn thành</option>
                    <option value="Cancelled">Đã hủy</option>
                  </select>
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn-admin-secondary" onClick={() => setIsModalOpen(false)}>
                  Đóng
                </button>
                <button type="submit" className="btn-admin-primary">
                  Cập nhật trạng thái
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
