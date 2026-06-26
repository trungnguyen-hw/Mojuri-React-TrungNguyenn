import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminData, type AdminBanner } from '../../data/adminData';

export const AdminBanners: React.FC = () => {
  const [banners, setBanners] = useState<AdminBanner[]>([]);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'Add' | 'Edit'>('Add');
  const [selectedBanner, setSelectedBanner] = useState<AdminBanner | null>(null);

  // Form fields
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formButtonText, setFormButtonText] = useState('');
  const [formButtonLink, setFormButtonLink] = useState('');
  const [formStatus, setFormStatus] = useState<'Active' | 'Inactive'>('Active');

  useEffect(() => {
    setBanners(adminData.getBanners());
  }, []);

  const openAddModal = () => {
    setModalMode('Add');
    setSelectedBanner(null);
    setFormTitle('');
    setFormSubtitle('');
    setFormImage('/media/slider/1.jpg');
    setFormButtonText('Shop Now');
    setFormButtonLink('/shop');
    setFormStatus('Active');
    setIsModalOpen(true);
  };

  const openEditModal = (banner: AdminBanner) => {
    setModalMode('Edit');
    setSelectedBanner(banner);
    setFormTitle(banner.title);
    setFormSubtitle(banner.subtitle);
    setFormImage(banner.image);
    setFormButtonText(banner.buttonText);
    setFormButtonLink(banner.buttonLink);
    setFormStatus(banner.status);
    setIsModalOpen(true);
  };

  const handleDeleteBanner = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa banner này?')) {
      const updated = banners.filter(b => b.id !== id);
      adminData.saveBanners(updated);
      setBanners(updated);
      alert('Đã xóa banner thành công!');
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (modalMode === 'Add') {
      const newBanner: AdminBanner = {
        id: 'banner-' + Date.now(),
        image: formImage,
        title: formTitle,
        subtitle: formSubtitle,
        buttonText: formButtonText,
        buttonLink: formButtonLink,
        status: formStatus
      };
      
      const updated = [...banners, newBanner];
      adminData.saveBanners(updated);
      setBanners(updated);
      alert('Đã thêm banner slider mới thành công!');
    } else if (modalMode === 'Edit' && selectedBanner) {
      const updated = banners.map(b => {
        if (b.id === selectedBanner.id) {
          return {
            ...b,
            image: formImage,
            title: formTitle,
            subtitle: formSubtitle,
            buttonText: formButtonText,
            buttonLink: formButtonLink,
            status: formStatus
          };
        }
        return b;
      });
      adminData.saveBanners(updated);
      setBanners(updated);
      alert('Đã cập nhật banner thành công!');
    }
    
    setIsModalOpen(false);
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Quản Lý Banner & Slider</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Banner / Slider</span>
        </div>
      </div>

      {/* Banners Grid Card */}
      <div className="admin-card">
        <div className="card-header">
          <h3 className="card-title">Danh Sách Banner Trang Chủ</h3>
          <button className="btn-admin-primary" onClick={openAddModal}>
            <i className="fa fa-plus"></i> Thêm banner
          </button>
        </div>
        <div className="card-body">
          {/* Slider Cards Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {banners.map((banner) => (
              <div 
                key={banner.id} 
                className="admin-card" 
                style={{ 
                  margin: 0, 
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  border: banner.status === 'Active' ? '1px solid var(--admin-border-color)' : '1px dashed var(--admin-danger)'
                }}
              >
                {/* Banner Image Preview */}
                <div style={{ position: 'relative', height: '160px', overflow: 'hidden' }}>
                  <img 
                    src={banner.image} 
                    alt={banner.title} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/600x300?text=Banner+Image';
                    }}
                  />
                  <div style={{ position: 'absolute', top: '10px', right: '10px' }}>
                    <span className={`badge ${banner.status === 'Active' ? 'badge-success' : 'badge-danger'}`}>
                      {banner.status === 'Active' ? 'Hiển thị' : 'Tạm ẩn'}
                    </span>
                  </div>
                </div>
                
                {/* Banner Content Details */}
                <div style={{ padding: '16px' }}>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '15px', fontWeight: 700 }}>{banner.title || 'Không có tiêu đề'}</h4>
                  <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: 'var(--admin-text-muted)' }}>{banner.subtitle || 'Không có mô tả phụ'}</p>
                  
                  <div style={{ padding: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '11px', display: 'block', color: 'var(--admin-text-muted)' }}>Nút hành động:</span>
                    <span style={{ fontSize: '12px', fontWeight: 600 }}>{banner.buttonText || 'N/A'} &rarr; {banner.buttonLink || 'N/A'}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                    <button className="btn-admin-secondary" style={{ padding: '6px 12px', fontSize: '12px' }} onClick={() => openEditModal(banner)}>
                      <i className="fa fa-pencil"></i> Sửa
                    </button>
                    <button 
                      className="btn-admin-secondary" 
                      style={{ padding: '6px 12px', fontSize: '12px', color: 'var(--admin-danger)', borderColor: 'rgba(220,53,69,0.2)' }} 
                      onClick={() => handleDeleteBanner(banner.id)}
                    >
                      <i className="fa fa-trash"></i> Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add / Edit Banner Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h4>{modalMode === 'Add' ? 'Thêm Banner Slider Mới' : `Sửa Banner Slider`}</h4>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                <div className="admin-form-group">
                  <label>Tiêu đề chính (Banner Title) *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    value={formTitle}
                    onChange={(e) => setFormTitle(e.target.value)}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Mô tả ngắn / Phụ (Subtitle)</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    value={formSubtitle}
                    onChange={(e) => setFormSubtitle(e.target.value)}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Đường dẫn hình ảnh (Banner Image URL) *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                  />
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label>Nhãn nút bấm (Button Text)</label>
                    <input 
                      type="text" 
                      className="admin-form-control" 
                      value={formButtonText}
                      onChange={(e) => setFormButtonText(e.target.value)}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Liên kết nút (Button Link)</label>
                    <input 
                      type="text" 
                      className="admin-form-control" 
                      value={formButtonLink}
                      onChange={(e) => setFormButtonLink(e.target.value)}
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Trạng thái hiển thị *</label>
                  <select 
                    className="admin-form-control"
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as any)}
                  >
                    <option value="Active">Hiển thị (Active)</option>
                    <option value="Inactive">Tạm ẩn (Inactive)</option>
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
