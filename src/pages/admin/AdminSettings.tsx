import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminData, type StoreSettings } from '../../data/adminData';

export const AdminSettings: React.FC = () => {
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  // Form states
  const [storeName, setStoreName] = useState('');
  const [websiteTitle, setWebsiteTitle] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [address, setAddress] = useState('');
  const [socialFacebook, setSocialFacebook] = useState('');
  const [socialInstagram, setSocialInstagram] = useState('');
  const [socialPinterest, setSocialPinterest] = useState('');
  const [defaultShippingFee, setDefaultShippingFee] = useState(15.00);
  const [mockPaymentGateway, setMockPaymentGateway] = useState(true);

  useEffect(() => {
    const data = adminData.getSettings();
    setSettings(data);
    
    // Set form fields
    setStoreName(data.storeName);
    setWebsiteTitle(data.websiteTitle);
    setLogoUrl(data.logoUrl);
    setContactEmail(data.contactEmail);
    setContactPhone(data.contactPhone);
    setAddress(data.address);
    setSocialFacebook(data.socialFacebook);
    setSocialInstagram(data.socialInstagram);
    setSocialPinterest(data.socialPinterest);
    setDefaultShippingFee(data.defaultShippingFee);
    setMockPaymentGateway(data.mockPaymentGateway);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const updatedSettings: StoreSettings = {
      storeName,
      websiteTitle,
      logoUrl,
      contactEmail,
      contactPhone,
      address,
      socialFacebook,
      socialInstagram,
      socialPinterest,
      defaultShippingFee: parseFloat(defaultShippingFee as any),
      mockPaymentGateway
    };

    adminData.saveSettings(updatedSettings);
    setSettings(updatedSettings);
    alert('Đã lưu các thay đổi cấu hình hệ thống thành công!');
  };

  if (!settings) return <div style={{ padding: '30px', textAlign: 'center' }}>Đang tải cấu hình...</div>;

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Cài Đặt Hệ Thống</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Cài đặt</span>
        </div>
      </div>

      {/* Settings Form Card */}
      <div className="admin-card">
        <form onSubmit={handleSubmit}>
          <div className="card-body">
            <div className="settings-grid">
              
              {/* Left Column: Store Details */}
              <div>
                <h4 className="settings-section-title">
                  <i className="fa fa-home" style={{ marginRight: '8px' }}></i> Thông tin cửa hàng
                </h4>
                
                <div className="admin-form-group">
                  <label>Tên cửa hàng / Website *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Tiêu đề Website SEO *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    value={websiteTitle}
                    onChange={(e) => setWebsiteTitle(e.target.value)}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Đường dẫn Logo URL *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                  />
                  <div style={{ marginTop: '8px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '6px', display: 'inline-block' }}>
                    <span style={{ fontSize: '11px', display: 'block', color: 'var(--admin-text-muted)', marginBottom: '4px' }}>Logo hiện tại:</span>
                    <img src={logoUrl} alt="Logo Preview" style={{ maxHeight: '30px', maxWidth: '150px', objectFit: 'contain' }} onError={(e) => {
                      (e.target as HTMLImageElement).src = '/media/logo.png';
                    }} />
                  </div>
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label>Email liên hệ *</label>
                    <input 
                      type="email" 
                      className="admin-form-control" 
                      required 
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                    />
                  </div>
                  
                  <div className="admin-form-group">
                    <label>Số điện thoại hotline *</label>
                    <input 
                      type="text" 
                      className="admin-form-control" 
                      required 
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Địa chỉ văn phòng / Store *</label>
                  <textarea 
                    className="admin-form-control" 
                    rows={2} 
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>
              </div>

              {/* Right Column: Policies and Payment Settings */}
              <div>
                <h4 className="settings-section-title">
                  <i className="fa fa-usd" style={{ marginRight: '8px' }}></i> Phí vận chuyển & Cổng thanh toán
                </h4>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label>Phí vận chuyển mặc định (USD) *</label>
                    <input 
                      type="number" 
                      className="admin-form-control" 
                      required 
                      min="0"
                      step="0.01"
                      value={defaultShippingFee}
                      onChange={(e) => setDefaultShippingFee(parseFloat(e.target.value))}
                    />
                  </div>
                  
                  <div className="admin-form-group">
                    <label>Cổng thanh toán thử nghiệm (Sandbox) *</label>
                    <select 
                      className="admin-form-control"
                      value={mockPaymentGateway ? 'true' : 'false'}
                      onChange={(e) => setMockPaymentGateway(e.target.value === 'true')}
                    >
                      <option value="true">Bật (Mô phỏng thanh toán)</option>
                      <option value="false">Tắt (Thanh toán thật)</option>
                    </select>
                  </div>
                </div>

                <h4 className="settings-section-title" style={{ marginTop: '24px' }}>
                  <i className="fa fa-share-alt" style={{ marginRight: '8px' }}></i> Mạng xã hội & Kênh truyền thông
                </h4>

                <div className="admin-form-group">
                  <label>Trang Facebook</label>
                  <div style={{ position: 'relative' }}>
                    <i className="fa fa-facebook" style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--admin-text-muted)' }}></i>
                    <input 
                      type="url" 
                      className="admin-form-control" 
                      style={{ paddingLeft: '32px' }}
                      value={socialFacebook}
                      onChange={(e) => setSocialFacebook(e.target.value)}
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Trang Instagram</label>
                  <div style={{ position: 'relative' }}>
                    <i className="fa fa-instagram" style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--admin-text-muted)' }}></i>
                    <input 
                      type="url" 
                      className="admin-form-control" 
                      style={{ paddingLeft: '32px' }}
                      value={socialInstagram}
                      onChange={(e) => setSocialInstagram(e.target.value)}
                    />
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Trang Pinterest</label>
                  <div style={{ position: 'relative' }}>
                    <i className="fa fa-pinterest" style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--admin-text-muted)' }}></i>
                    <input 
                      type="url" 
                      className="admin-form-control" 
                      style={{ paddingLeft: '32px' }}
                      value={socialPinterest}
                      onChange={(e) => setSocialPinterest(e.target.value)}
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
          
          <div className="card-footer" style={{ display: 'flex', justifyContent: 'flex-end', padding: '16px 24px', backgroundColor: '#f8f9fa', borderTop: '1px solid var(--admin-border-color)' }}>
            <button type="submit" className="btn-admin-primary" style={{ padding: '10px 24px' }}>
              <i className="fa fa-save"></i> Lưu cài đặt hệ thống
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
