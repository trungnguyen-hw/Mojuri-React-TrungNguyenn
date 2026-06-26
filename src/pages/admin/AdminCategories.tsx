import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { type AdminCategory } from '../../data/adminData';
import { categoryService } from '../../services/categoryService';

export const AdminCategories: React.FC = () => {
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'Add' | 'Edit'>('Add');
  const [selectedCategory, setSelectedCategory] = useState<AdminCategory | null>(null);
  
  // Form states
  const [formName, setFormName] = useState('');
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
      const data = await categoryService.getAllCategories();
      const mapped = data.map((c: any) => ({
        id: c._id || c.id,
        name: c.name,
        productCount: c.productCount || 0,
        status: c.status === 'Active' ? 'Active' : 'Inactive'
      }));
      setCategories(mapped);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Lấy danh sách danh mục thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const filteredCategories = categories.filter(cat => 
    cat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setModalMode('Add');
    setSelectedCategory(null);
    setFormName('');
    setFormStatus('Active');
    setIsModalOpen(true);
  };

  const openEditModal = (category: AdminCategory) => {
    setModalMode('Edit');
    setSelectedCategory(category);
    setFormName(category.name);
    setFormStatus(category.status);
    setIsModalOpen(true);
  };

  const handleDeleteCategory = async (id: string) => {
    const categoryToDelete = categories.find(c => c.id === id);
    if (categoryToDelete && categoryToDelete.productCount > 0) {
      alert(`Không thể xóa danh mục này vì đang có ${categoryToDelete.productCount} sản phẩm thuộc danh mục! Hãy chuyển sản phẩm sang danh mục khác trước.`);
      return;
    }
    
    if (window.confirm('Bạn có chắc chắn muốn xóa danh mục này?')) {
      try {
        await categoryService.deleteCategory(id);
        setCategories(prev => prev.filter(c => c.id !== id));
        alert('Đã xóa danh mục thành công!');
      } catch (err: any) {
        alert(err.message || 'Xóa danh mục thất bại.');
      }
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const payload = {
      name: formName,
      slug: formName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: `Luxury items for ${formName}`,
      status: formStatus
    };

    try {
      if (modalMode === 'Add') {
        const created = await categoryService.createCategory(payload);
        const mappedCreated: AdminCategory = {
          id: created._id || created.id,
          name: created.name,
          productCount: 0,
          status: created.status === 'Active' ? 'Active' : 'Inactive'
        };
        setCategories(prev => [...prev, mappedCreated]);
        alert('Đã thêm danh mục mới thành công!');
      } else if (modalMode === 'Edit' && selectedCategory) {
        const updated = await categoryService.updateCategory(selectedCategory.id, payload);
        const mappedUpdated: AdminCategory = {
          id: updated._id || updated.id,
          name: updated.name,
          productCount: selectedCategory.productCount,
          status: updated.status === 'Active' ? 'Active' : 'Inactive'
        };
        setCategories(prev => prev.map(c => c.id === selectedCategory.id ? mappedUpdated : c));
        alert('Đã cập nhật danh mục thành công!');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Thao tác danh mục thất bại.');
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Quản Lý Danh Mục</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Danh mục</span>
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
                  placeholder="Tìm kiếm danh mục..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="filter-right">
              <button className="btn-admin-primary" onClick={openAddModal}>
                <i className="fa fa-plus"></i>
                <span>Thêm danh mục</span>
              </button>
            </div>
          </div>

          {/* Categories Table */}
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '120px' }}>Mã ID</th>
                  <th>Tên danh mục</th>
                  <th>Số sản phẩm</th>
                  <th>Trạng thái</th>
                  <th style={{ width: '120px' }}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '30px' }}>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Đang tải danh mục...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-danger)' }}>
                      {error}
                    </td>
                  </tr>
                ) : filteredCategories.length > 0 ? (
                  filteredCategories.map((category) => (
                    <tr key={category.id}>
                      <td><code>{category.id}</code></td>
                      <td><span style={{ fontWeight: 600 }}>{category.name}</span></td>
                      <td>{category.productCount}</td>
                      <td>
                        <span className={`badge ${category.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                          {category.status === 'Active' ? 'Hoạt động' : 'Tạm ngưng'}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon btn-edit" title="Sửa" onClick={() => openEditModal(category)}>
                            <i className="fa fa-pencil"></i>
                          </button>
                          <button className="btn-icon btn-delete" title="Xóa" onClick={() => handleDeleteCategory(category.id)}>
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                      Không tìm thấy danh mục nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Add / Edit */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h4>{modalMode === 'Add' ? 'Thêm Danh Mục Mới' : `Sửa Danh Mục: ${selectedCategory?.name}`}</h4>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="admin-form-group">
                  <label>Tên danh mục *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                  />
                </div>
                
                <div className="admin-form-group">
                  <label>Trạng thái *</label>
                  <select 
                    className="admin-form-control"
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as any)}
                  >
                    <option value="Active">Hoạt động</option>
                    <option value="Inactive">Tạm ngưng</option>
                  </select>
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
