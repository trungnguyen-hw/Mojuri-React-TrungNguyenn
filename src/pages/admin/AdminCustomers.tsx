import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { type AdminCustomer } from '../../data/adminData';
import { userService } from '../../services/userService';
import { orderService } from '../../services/orderService';

export const AdminCustomers: React.FC = () => {
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // View modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<AdminCustomer | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const [usersData, ordersData] = await Promise.all([
        userService.getAllUsers(),
        orderService.getAllOrders()
      ]);
      
      // Filter out admins to get only customers
      const clientUsers = usersData.filter((u: any) => u.role !== 'admin');
      
      const mapped = clientUsers.map((u: any) => {
        // Find orders for this user by email
        const userOrders = ordersData.filter((o: any) => o.customerEmail?.toLowerCase() === u.email?.toLowerCase());
        const totalSpent = userOrders
          .filter((o: any) => o.status !== 'Cancelled')
          .reduce((sum: number, o: any) => sum + (o.total || 0), 0);
        
        // Find phone number if available from user details or orders
        const phone = u.phone || (userOrders.length > 0 ? userOrders[0].checkoutData?.phone || '' : '');

        return {
          id: u._id || u.id,
          name: u.name,
          email: u.email,
          phone: phone,
          orderCount: userOrders.length,
          totalSpent: totalSpent,
          status: u.status === 'Blocked' ? 'Blocked' : 'Active'
        };
      });
      
      setCustomers(mapped);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Lấy danh sách khách hàng thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.phone.includes(searchTerm)
  );

  const handleToggleBlock = async (customer: AdminCustomer) => {
    const actionText = customer.status === 'Active' ? 'khóa' : 'mở khóa';
    if (window.confirm(`Bạn có chắc chắn muốn ${actionText} tài khoản của khách hàng ${customer.name}?`)) {
      try {
        const newStatus = customer.status === 'Active' ? 'Blocked' : 'Active';
        await userService.updateUser(customer.id, { status: newStatus });
        
        setCustomers(prev => prev.map(c => {
          if (c.id === customer.id) {
            return {
              ...c,
              status: newStatus as 'Active' | 'Blocked'
            };
          }
          return c;
        }));
        
        alert(`Đã ${actionText} khách hàng thành công!`);
      } catch (err: any) {
        alert(err.message || 'Cập nhật trạng thái khách hàng thất bại.');
      }
    }
  };

  const openViewModal = (customer: AdminCustomer) => {
    setSelectedCustomer(customer);
    setIsModalOpen(true);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Quản Lý Khách Hàng</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Khách hàng</span>
        </div>
      </div>

      {/* Filter and Content Card */}
      <div className="admin-card">
        <div className="card-body">
          <div className="filter-bar">
            <div className="filter-left">
              <div className="search-input-wrapper">
                <i className="fa fa-search"></i>
                <input 
                  type="text" 
                  placeholder="Tìm theo Tên, Email hoặc Số điện thoại..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Customers Table */}
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '120px' }}>Mã KH</th>
                  <th>Tên khách hàng</th>
                  <th>Email</th>
                  <th>Số điện thoại</th>
                  <th>Số đơn đã mua</th>
                  <th>Tổng chi tiêu</th>
                  <th>Trạng thái</th>
                  <th style={{ width: '150px' }}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '30px' }}>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Đang tải khách hàng...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-danger)' }}>
                      {error}
                    </td>
                  </tr>
                ) : filteredCustomers.length > 0 ? (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td><code>{customer.id}</code></td>
                      <td><span style={{ fontWeight: 600 }}>{customer.name}</span></td>
                      <td>{customer.email}</td>
                      <td>{customer.phone || 'N/A'}</td>
                      <td>{customer.orderCount} đơn hàng</td>
                      <td><span style={{ fontWeight: 700, color: 'var(--admin-primary)' }}>{formatCurrency(customer.totalSpent)}</span></td>
                      <td>
                        <span className={`badge ${customer.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                          {customer.status === 'Active' ? 'Hoạt động' : 'Đang khóa'}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-admin-secondary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => openViewModal(customer)}>
                            <i className="fa fa-eye"></i> Xem
                          </button>
                          <button 
                            className={`btn-icon ${customer.status === 'Active' ? 'btn-delete' : 'btn-edit'}`} 
                            title={customer.status === 'Active' ? 'Khóa tài khoản' : 'Mở khóa tài khoản'}
                            onClick={() => handleToggleBlock(customer)}
                          >
                            <i className={customer.status === 'Active' ? 'fa fa-lock' : 'fa fa-unlock'}></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                      Không tìm thấy khách hàng nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* View Customer Details Modal */}
      {isModalOpen && selectedCustomer && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h4>Thông Tin Chi Tiết Khách Hàng: {selectedCustomer.name}</h4>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>
            <div className="modal-body">
              <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <img 
                  src={`https://i.pravatar.cc/150?u=${selectedCustomer.email}`} 
                  alt={selectedCustomer.name} 
                  style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid var(--admin-primary)' }} 
                />
                <h4 style={{ margin: '10px 0 2px 0', fontSize: '18px' }}>{selectedCustomer.name}</h4>
                <span className={`badge ${selectedCustomer.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                  {selectedCustomer.status === 'Active' ? 'Hoạt động' : 'Bị khóa'}
                </span>
              </div>
              <div style={{ padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                <p style={{ margin: '8px 0', fontSize: '13px' }}><strong>Mã khách hàng:</strong> <code>{selectedCustomer.id}</code></p>
                <p style={{ margin: '8px 0', fontSize: '13px' }}><strong>Địa chỉ Email:</strong> {selectedCustomer.email}</p>
                <p style={{ margin: '8px 0', fontSize: '13px' }}><strong>Số điện thoại:</strong> {selectedCustomer.phone || 'Chưa cập nhật'}</p>
                <p style={{ margin: '8px 0', fontSize: '13px' }}><strong>Số đơn đã đặt:</strong> {selectedCustomer.orderCount}</p>
                <p style={{ margin: '8px 0', fontSize: '13px' }}><strong>Tổng chi tiêu:</strong> {formatCurrency(selectedCustomer.totalSpent)}</p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn-admin-primary" onClick={() => setIsModalOpen(false)}>Đóng</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
