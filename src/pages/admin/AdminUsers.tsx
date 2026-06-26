import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { type AdminUser } from '../../data/adminData';
import { userService } from '../../services/userService';

export const AdminUsers: React.FC = () => {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'Add' | 'Edit'>('Add');
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState<'Admin' | 'Manager' | 'Staff'>('Staff');
  const [formStatus, setFormStatus] = useState<'Active' | 'Inactive'>('Active');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await userService.getAllUsers();
      const mapped = data.map((u: any) => ({
        id: u._id || u.id,
        name: u.name,
        email: u.email,
        role: u.role === 'admin' ? 'Admin' : 'Staff',
        status: u.status === 'Active' ? 'Active' : 'Inactive',
        createdAt: u.createdAt ? u.createdAt.split('T')[0] : ''
      }));
      setUsers(mapped);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Lấy danh sách người dùng thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setModalMode('Add');
    setSelectedUser(null);
    setFormName('');
    setFormEmail('');
    setFormRole('Staff');
    setFormStatus('Active');
    setIsModalOpen(true);
  };

  const openEditModal = (user: AdminUser) => {
    setModalMode('Edit');
    setSelectedUser(user);
    setFormName(user.name);
    setFormEmail(user.email);
    setFormRole(user.role);
    setFormStatus(user.status);
    setIsModalOpen(true);
  };

  const handleDeleteUser = async (id: string) => {
    const user = users.find(u => u.id === id);
    if (user && user.email === 'admin@mojuri.com') {
      alert('Không thể xóa tài khoản Quản trị viên tối cao (Super Admin)!');
      return;
    }
    
    if (window.confirm('Bạn có chắc chắn muốn xóa tài khoản nhân viên này khỏi hệ thống?')) {
      try {
        await userService.deleteUser(id);
        setUsers(prev => prev.filter(u => u.id !== id));
        alert('Đã xóa tài khoản nhân viên thành công!');
      } catch (err: any) {
        alert(err.message || 'Xóa tài khoản thất bại.');
      }
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const payload = {
      name: formName,
      email: formEmail,
      role: formRole === 'Admin' ? 'admin' : 'user',
      status: formStatus
    };

    try {
      if (modalMode === 'Add') {
        alert('Vui lòng sử dụng trang đăng ký ở client để tạo người dùng mới nhằm đảm bảo mật khẩu được mã hóa an toàn!');
      } else if (modalMode === 'Edit' && selectedUser) {
        const updated = await userService.updateUser(selectedUser.id, payload);
        const mappedUpdated: AdminUser = {
          id: updated._id || updated.id,
          name: updated.name,
          email: updated.email,
          role: updated.role === 'admin' ? 'Admin' : 'Staff',
          status: updated.status === 'Active' ? 'Active' : 'Inactive',
          createdAt: selectedUser.createdAt
        };
        setUsers(prev => prev.map(u => u.id === selectedUser.id ? mappedUpdated : u));
        alert('Đã cập nhật thông tin người dùng thành công!');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Thao tác người dùng thất bại.');
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case 'Admin': return <span className="badge badge-danger">Administrator</span>;
      case 'Manager': return <span className="badge badge-info">Manager</span>;
      case 'Staff': return <span className="badge badge-success">Staff</span>;
      default: return <span className="badge">{role}</span>;
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Quản Lý Nhân Sự & Phân Quyền</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Người dùng</span>
        </div>
      </div>

      {/* Users Control Card */}
      <div className="admin-card">
        <div className="card-body">
          <div className="filter-bar">
            <div className="filter-left">
              <div className="search-input-wrapper">
                <i className="fa fa-search"></i>
                <input 
                  type="text" 
                  placeholder="Tìm theo Tên hoặc Email nhân viên..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="filter-right">
              <button className="btn-admin-primary" onClick={openAddModal}>
                <i className="fa fa-plus"></i>
                <span>Thêm nhân sự</span>
              </button>
            </div>
          </div>

          {/* Users Table */}
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Họ và tên</th>
                  <th>Email</th>
                  <th>Vai trò</th>
                  <th>Ngày tạo</th>
                  <th>Trạng thái</th>
                  <th style={{ width: '120px' }}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '30px' }}>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Đang tải tài khoản...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-danger)' }}>
                      {error}
                    </td>
                  </tr>
                ) : filteredUsers.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <img src={`https://i.pravatar.cc/100?u=${user.email}`} alt={user.name} className="table-img" style={{ width: '32px', height: '32px', borderRadius: '50%' }} />
                          <span style={{ fontWeight: 600 }}>{user.name}</span>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>{getRoleBadge(user.role)}</td>
                      <td>{user.createdAt}</td>
                      <td>
                        <span className={`badge ${user.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                          {user.status === 'Active' ? 'Đang hoạt động' : 'Tạm khóa'}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon btn-edit" title="Sửa" onClick={() => openEditModal(user)}>
                            <i className="fa fa-pencil"></i>
                          </button>
                          <button className="btn-icon btn-delete" title="Xóa" onClick={() => handleDeleteUser(user.id)}>
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                      Không tìm thấy tài khoản nhân viên nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add / Edit User Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h4>{modalMode === 'Add' ? 'Thêm Tài Khoản Nhân Viên' : `Sửa Tài Khoản: ${selectedUser?.name}`}</h4>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="admin-form-group">
                  <label>Họ và tên nhân sự *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                  />
                </div>
                
                <div className="admin-form-group">
                  <label>Địa chỉ Email *</label>
                  <input 
                    type="email" 
                    className="admin-form-control" 
                    required 
                    disabled={modalMode === 'Edit'}
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                  />
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label>Vai trò / Quyền hạn *</label>
                    <select 
                      className="admin-form-control"
                      value={formRole}
                      onChange={(e) => setFormRole(e.target.value as any)}
                    >
                      <option value="Admin">Administrator</option>
                      <option value="Manager">Manager</option>
                      <option value="Staff">Staff</option>
                    </select>
                  </div>
                  
                  <div className="admin-form-group">
                    <label>Trạng thái hoạt động *</label>
                    <select 
                      className="admin-form-control"
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value as any)}
                    >
                      <option value="Active">Đang hoạt động</option>
                      <option value="Inactive">Tạm khóa</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn-admin-secondary" onClick={() => setIsModalOpen(false)}>
                  Hủy
                </button>
                <button type="submit" className="btn-admin-primary">
                  Lưu lại
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
