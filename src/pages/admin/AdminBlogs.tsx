import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { type AdminBlog } from '../../data/adminData';
import { blogService } from '../../services/blogService';

export const AdminBlogs: React.FC = () => {
  const [blogs, setBlogs] = useState<AdminBlog[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'Add' | 'Edit' | 'View'>('Add');
  const [selectedBlog, setSelectedBlog] = useState<AdminBlog | null>(null);

  // Form fields states
  const [formTitle, setFormTitle] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formAuthor, setFormAuthor] = useState('');
  const [formSummary, setFormSummary] = useState('');
  const [formContent, setFormContent] = useState('');
  const [formStatus, setFormStatus] = useState<'Published' | 'Draft'>('Published');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await blogService.getAllBlogs();
      const mapped = data.map((b: any) => ({
        id: b._id || b.id,
        title: b.title,
        image: b.coverImage || '/media/blog/1.jpg',
        author: b.author || 'Mojuri Admin',
        createdAt: b.createdAt ? b.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
        status: b.status === 'Published' ? 'Published' : 'Draft',
        summary: b.excerpt || '',
        content: b.content || ''
      }));
      setBlogs(mapped);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Lấy danh sách bài viết thất bại.');
    } finally {
      setLoading(false);
    }
  };

  const filteredBlogs = blogs.filter(b => 
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const openAddModal = () => {
    setModalMode('Add');
    setSelectedBlog(null);
    setFormTitle('');
    setFormImage('/media/blog/1.jpg');
    setFormAuthor('Nguyen Van Admin');
    setFormSummary('');
    setFormContent('');
    setFormStatus('Published');
    setIsModalOpen(true);
  };

  const openEditModal = (blog: AdminBlog) => {
    setModalMode('Edit');
    setSelectedBlog(blog);
    setFormTitle(blog.title);
    setFormImage(blog.image);
    setFormAuthor(blog.author);
    setFormSummary(blog.summary);
    setFormContent(blog.content);
    setFormStatus(blog.status);
    setIsModalOpen(true);
  };

  const openViewModal = (blog: AdminBlog) => {
    setModalMode('View');
    setSelectedBlog(blog);
    setFormTitle(blog.title);
    setFormImage(blog.image);
    setFormAuthor(blog.author);
    setFormSummary(blog.summary);
    setFormContent(blog.content);
    setFormStatus(blog.status);
    setIsModalOpen(true);
  };

  const handleDeleteBlog = async (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bài viết này khỏi hệ thống?')) {
      try {
        await blogService.deleteBlog(id);
        setBlogs(prev => prev.filter(b => b.id !== id));
        alert('Đã xóa bài viết thành công!');
      } catch (err: any) {
        alert(err.message || 'Xóa bài viết thất bại.');
      }
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const payload = {
      title: formTitle,
      slug: formTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      excerpt: formSummary,
      content: formContent,
      coverImage: formImage || '/media/blog/1.jpg',
      category: 'Jewelry',
      status: formStatus
    };

    try {
      if (modalMode === 'Add') {
        const created = await blogService.createBlog(payload);
        const mappedCreated: AdminBlog = {
          id: created._id || created.id,
          title: created.title,
          image: created.coverImage || '/media/blog/1.jpg',
          author: created.author || 'Mojuri Admin',
          createdAt: created.createdAt ? created.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
          status: created.status === 'Published' ? 'Published' : 'Draft',
          summary: created.excerpt || '',
          content: created.content || ''
        };
        setBlogs(prev => [mappedCreated, ...prev]);
        alert('Đã thêm bài viết mới thành công!');
      } else if (modalMode === 'Edit' && selectedBlog) {
        const updated = await blogService.updateBlog(selectedBlog.id, payload);
        const mappedUpdated: AdminBlog = {
          id: updated._id || updated.id,
          title: updated.title,
          image: updated.coverImage || '/media/blog/1.jpg',
          author: updated.author || 'Mojuri Admin',
          createdAt: updated.createdAt ? updated.createdAt.split('T')[0] : new Date().toISOString().split('T')[0],
          status: updated.status === 'Published' ? 'Published' : 'Draft',
          summary: updated.excerpt || '',
          content: updated.content || ''
        };
        setBlogs(prev => prev.map(b => b.id === selectedBlog.id ? mappedUpdated : b));
        alert('Đã cập nhật bài viết thành công!');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Thao tác bài viết thất bại.');
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Quản Lý Bài Viết & Blog</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Bài viết</span>
        </div>
      </div>

      {/* Blogs Table Card */}
      <div className="admin-card">
        <div className="card-body">
          <div className="filter-bar">
            <div className="filter-left">
              <div className="search-input-wrapper">
                <i className="fa fa-search"></i>
                <input 
                  type="text" 
                  placeholder="Tìm kiếm theo tiêu đề hoặc tác giả..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="filter-right">
              <button className="btn-admin-primary" onClick={openAddModal}>
                <i className="fa fa-plus"></i>
                <span>Thêm bài viết</span>
              </button>
            </div>
          </div>

          {/* Blogs Grid Table */}
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '80px' }}>Ảnh bìa</th>
                  <th>Tiêu đề bài viết</th>
                  <th>Tác giả</th>
                  <th>Ngày đăng</th>
                  <th>Trạng thái</th>
                  <th style={{ width: '120px' }}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '30px' }}>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Đang tải bài viết...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-danger)' }}>
                      {error}
                    </td>
                  </tr>
                ) : filteredBlogs.length > 0 ? (
                  filteredBlogs.map((blog) => (
                    <tr key={blog.id}>
                      <td>
                        <img src={blog.image} alt={blog.title} className="table-img" style={{ width: '60px', height: '40px' }} />
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {blog.title}
                        </div>
                        <div style={{ fontSize: '11px', color: 'var(--admin-text-muted)', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {blog.summary}
                        </div>
                      </td>
                      <td>{blog.author}</td>
                      <td>{blog.createdAt}</td>
                      <td>
                        <span className={`badge ${blog.status === 'Published' ? 'badge-success' : 'badge-warning'}`}>
                          {blog.status === 'Published' ? 'Đã xuất bản' : 'Bản nháp'}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon" title="Xem" onClick={() => openViewModal(blog)}>
                            <i className="fa fa-eye"></i>
                          </button>
                          <button className="btn-icon btn-edit" title="Sửa" onClick={() => openEditModal(blog)}>
                            <i className="fa fa-pencil"></i>
                          </button>
                          <button className="btn-icon btn-delete" title="Xóa" onClick={() => handleDeleteBlog(blog.id)}>
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                      Không tìm thấy bài viết nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add / Edit / View Blog Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content" style={{ maxWidth: '650px' }}>
            <div className="modal-header">
              <h4>
                {modalMode === 'Add' ? 'Thêm Bài Viết Mới' : 
                 modalMode === 'Edit' ? `Sửa Bài Viết: ${selectedBlog?.title}` : 'Chi Tiết Bài Viết'}
              </h4>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="admin-form-group">
                  <label>Tiêu đề bài viết *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    disabled={modalMode === 'View'}
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                  />
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label>Tác giả *</label>
                    <input 
                      type="text" 
                      className="admin-form-control" 
                      required 
                      disabled={modalMode === 'View'}
                      value={formAuthor}
                      onChange={(e) => setFormAuthor(e.target.value)}
                    />
                  </div>
                  
                  <div className="admin-form-group">
                    <label>Trạng thái hiển thị *</label>
                    <select 
                      className="admin-form-control"
                      disabled={modalMode === 'View'}
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value as any)}
                    >
                      <option value="Published">Đã xuất bản</option>
                      <option value="Draft">Bản nháp</option>
                    </select>
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Đường dẫn ảnh đại diện (Cover Image URL) *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    disabled={modalMode === 'View'}
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Mô tả ngắn / Tóm tắt *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    disabled={modalMode === 'View'}
                    value={formSummary}
                    onChange={(e) => setFormSummary(e.target.value)}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Nội dung chi tiết bài viết</label>
                  <textarea 
                    className="admin-form-control" 
                    rows={6}
                    disabled={modalMode === 'View'}
                    value={formContent}
                    onChange={(e) => setFormContent(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn-admin-secondary" onClick={() => setIsModalOpen(false)}>
                  Hủy
                </button>
                {modalMode !== 'View' && (
                  <button type="submit" className="btn-admin-primary">
                    Lưu bài viết
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
