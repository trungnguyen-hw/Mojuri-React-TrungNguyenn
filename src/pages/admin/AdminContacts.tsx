import React, { useEffect, useState } from 'react';
import { contactService } from '../../services/contactService';

interface ContactItem {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'read' | 'unread';
  createdAt: string;
}

export const AdminContacts: React.FC = () => {
  const [contacts, setContacts] = useState<ContactItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedContact, setSelectedContact] = useState<ContactItem | null>(null);

  const fetchContacts = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await contactService.getAllContacts();
      setContacts(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Không thể tải danh sách tin nhắn liên hệ.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleToggleStatus = async (id: string, currentStatus: string) => {
    const newStatus = currentStatus === 'unread' ? 'read' : 'unread';
    try {
      const updated = await contactService.updateContactStatus(id, newStatus);
      setContacts(prev => prev.map(c => c._id === id ? { ...c, status: updated.status } : c));
      if (selectedContact && selectedContact._id === id) {
        setSelectedContact(prev => prev ? { ...prev, status: updated.status } : null);
      }
    } catch (err: any) {
      alert(err.message || 'Cập nhật trạng thái thất bại.');
    }
  };

  const handleViewDetails = async (contact: ContactItem) => {
    setSelectedContact(contact);
    if (contact.status === 'unread') {
      // Auto mark as read on view
      try {
        const updated = await contactService.updateContactStatus(contact._id, 'read');
        setContacts(prev => prev.map(c => c._id === contact._id ? { ...c, status: updated.status } : c));
      } catch (err) {
        console.error('Không thể tự động đánh dấu đã đọc:', err);
      }
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bạn có chắc chắn muốn xóa tin nhắn này?')) return;
    try {
      await contactService.deleteContact(id);
      setContacts(prev => prev.filter(c => c._id !== id));
      if (selectedContact && selectedContact._id === id) {
        setSelectedContact(null);
      }
    } catch (err: any) {
      alert(err.message || 'Xóa tin nhắn thất bại.');
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="admin-page-title">Quản Lý Liên Hệ</h2>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><a href="/admin/dashboard">Admin</a></li>
              <li className="breadcrumb-item active" aria-current="page">Liên hệ</li>
            </ol>
          </nav>
        </div>
        <button className="btn btn-outline-secondary btn-sm" onClick={fetchContacts}>
          <i className="fa fa-refresh mr-1"></i> Làm mới
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Đang tải tin nhắn...</span>
          </div>
        </div>
      ) : contacts.length === 0 ? (
        <div className="text-center py-5 border rounded bg-white">
          <i className="fa fa-envelope-open-o text-muted mb-3" style={{ fontSize: '48px' }}></i>
          <h4>Không có tin nhắn liên hệ nào</h4>
          <p className="text-muted">Hộp thư của bạn hiện đang trống.</p>
        </div>
      ) : (
        <div className="card shadow-sm border-0">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th>Khách hàng</th>
                    <th>Chủ đề</th>
                    <th>Ngày gửi</th>
                    <th>Trạng thái</th>
                    <th className="text-end px-4">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((contact) => (
                    <tr key={contact._id} style={{ fontWeight: contact.status === 'unread' ? 'bold' : 'normal' }}>
                      <td>
                        <div className="d-flex flex-column">
                          <span>{contact.name}</span>
                          <span className="text-muted small" style={{ fontWeight: 'normal' }}>{contact.email}</span>
                        </div>
                      </td>
                      <td>{contact.subject}</td>
                      <td>{new Date(contact.createdAt).toLocaleString('vi-VN')}</td>
                      <td>
                        <span className={`badge rounded-pill ${contact.status === 'unread' ? 'bg-danger' : 'bg-success'}`}>
                          {contact.status === 'unread' ? 'Chưa đọc' : 'Đã đọc'}
                        </span>
                      </td>
                      <td className="text-end px-4">
                        <div className="d-flex justify-content-end gap-2">
                          <button 
                            className="btn btn-sm btn-primary"
                            onClick={() => handleViewDetails(contact)}
                          >
                            <i className="fa fa-eye"></i> Xem
                          </button>
                          <button 
                            className={`btn btn-sm ${contact.status === 'unread' ? 'btn-outline-success' : 'btn-outline-warning'}`}
                            onClick={() => handleToggleStatus(contact._id, contact.status)}
                            title={contact.status === 'unread' ? 'Đánh dấu đã đọc' : 'Đánh dấu chưa đọc'}
                          >
                            <i className={contact.status === 'unread' ? 'fa fa-check' : 'fa fa-envelope-o'}></i>
                          </button>
                          <button 
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(contact._id)}
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {selectedContact && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title font-weight-bold">Chi tiết tin nhắn liên hệ</h5>
                <button type="button" className="btn-close" onClick={() => setSelectedContact(null)} aria-label="Close"></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <span className="text-muted small">Người gửi:</span>
                  <p className="mb-0 font-weight-bold">{selectedContact.name} ({selectedContact.email})</p>
                </div>
                <div className="mb-3">
                  <span className="text-muted small">Chủ đề:</span>
                  <p className="mb-0 font-weight-bold">{selectedContact.subject}</p>
                </div>
                <div className="mb-3">
                  <span className="text-muted small">Thời gian gửi:</span>
                  <p className="mb-0 text-muted">{new Date(selectedContact.createdAt).toLocaleString('vi-VN')}</p>
                </div>
                <div className="mb-3">
                  <span className="text-muted small">Trạng thái:</span>
                  <div className="mt-1">
                    <span className={`badge rounded-pill ${selectedContact.status === 'unread' ? 'bg-danger' : 'bg-success'}`}>
                      {selectedContact.status === 'unread' ? 'Chưa đọc' : 'Đã đọc'}
                    </span>
                  </div>
                </div>
                <div className="mb-3 border-top pt-3">
                  <span className="text-muted small">Nội dung tin nhắn:</span>
                  <div className="p-3 border rounded mt-2 bg-light" style={{ whiteSpace: 'pre-wrap', maxHeight: '200px', overflowY: 'auto' }}>
                    {selectedContact.message}
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className={`btn btn-${selectedContact.status === 'unread' ? 'success' : 'warning'}`}
                  onClick={() => handleToggleStatus(selectedContact._id, selectedContact.status)}
                >
                  {selectedContact.status === 'unread' ? 'Đánh dấu đã đọc' : 'Đánh dấu chưa đọc'}
                </button>
                <button type="button" className="btn btn-outline-danger" onClick={() => handleDelete(selectedContact._id)}>
                  Xóa tin nhắn
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedContact(null)}>Đóng</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminContacts;
