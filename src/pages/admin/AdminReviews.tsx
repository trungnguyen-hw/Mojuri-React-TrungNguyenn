import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminData, type AdminReview } from '../../data/adminData';

export const AdminReviews: React.FC = () => {
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    setReviews(adminData.getReviews());
  }, []);

  const filteredReviews = reviews.filter(rev => {
    return statusFilter === 'All' || rev.status === statusFilter;
  });

  const handleUpdateStatus = (id: string, nextStatus: AdminReview['status']) => {
    const statusLabel = nextStatus === 'Approved' ? 'duyệt' : 'ẩn';
    if (window.confirm(`Bạn có chắc chắn muốn ${statusLabel} đánh giá này?`)) {
      const updated = reviews.map(r => {
        if (r.id === id) {
          return { ...r, status: nextStatus };
        }
        return r;
      });
      adminData.saveReviews(updated);
      setReviews(updated);
      alert(`Đã cập nhật trạng thái đánh giá thành công!`);
    }
  };

  const handleDeleteReview = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa vĩnh viễn đánh giá này?')) {
      const updated = reviews.filter(r => r.id !== id);
      adminData.saveReviews(updated);
      setReviews(updated);
      alert('Đã xóa đánh giá thành công!');
    }
  };

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <i 
          key={i} 
          className={i <= rating ? "fa fa-star" : "fa fa-star-o"} 
          style={{ color: '#ffc107', marginRight: '2px' }}
        ></i>
      );
    }
    return stars;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Approved': return <span className="badge badge-success">Đã duyệt</span>;
      case 'Pending': return <span className="badge badge-warning">Chờ duyệt</span>;
      case 'Hidden': return <span className="badge badge-danger">Đang ẩn</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Quản Lý Đánh Giá & Bình Luận</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Đánh giá</span>
        </div>
      </div>

      {/* Control Filters and Table */}
      <div className="admin-card">
        <div className="card-body">
          <div className="filter-bar">
            <div className="filter-left">
              <select 
                className="select-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">Tất cả trạng thái</option>
                <option value="Approved">Đã duyệt</option>
                <option value="Pending">Chờ duyệt</option>
                <option value="Hidden">Đang ẩn</option>
              </select>
            </div>
          </div>

          {/* Reviews Table */}
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '150px' }}>Khách hàng</th>
                  <th style={{ width: '180px' }}>Sản phẩm</th>
                  <th style={{ width: '100px' }}>Số sao</th>
                  <th>Nội dung đánh giá</th>
                  <th style={{ width: '120px' }}>Ngày gửi</th>
                  <th style={{ width: '120px' }}>Trạng thái</th>
                  <th style={{ width: '150px' }}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {filteredReviews.length > 0 ? (
                  filteredReviews.map((rev) => (
                    <tr key={rev.id}>
                      <td>
                        <div style={{ fontWeight: 600 }}>{rev.customerName}</div>
                      </td>
                      <td>
                        <span style={{ fontSize: '13px', fontWeight: 500 }}>{rev.productName}</span>
                      </td>
                      <td>
                        <div style={{ display: 'flex' }}>{renderStars(rev.rating)}</div>
                      </td>
                      <td>
                        <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.4, maxWidth: '400px', wordBreak: 'break-word' }}>
                          "{rev.content}"
                        </p>
                      </td>
                      <td>{rev.createdAt}</td>
                      <td>{getStatusBadge(rev.status)}</td>
                      <td>
                        <div className="actions-cell">
                          {rev.status !== 'Approved' && (
                            <button 
                              className="btn-admin-primary" 
                              style={{ padding: '4px 8px', fontSize: '11px', whiteSpace: 'nowrap' }}
                              onClick={() => handleUpdateStatus(rev.id, 'Approved')}
                            >
                              <i className="fa fa-check"></i> Duyệt
                            </button>
                          )}
                          {rev.status === 'Approved' && (
                            <button 
                              className="btn-admin-secondary" 
                              style={{ padding: '4px 8px', fontSize: '11px', whiteSpace: 'nowrap' }}
                              onClick={() => handleUpdateStatus(rev.id, 'Hidden')}
                            >
                              <i className="fa fa-eye-slash"></i> Ẩn
                            </button>
                          )}
                          <button 
                            className="btn-icon btn-delete" 
                            title="Xóa đánh giá"
                            onClick={() => handleDeleteReview(rev.id)}
                          >
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                      Không tìm thấy đánh giá nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
