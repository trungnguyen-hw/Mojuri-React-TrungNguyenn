import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { type AdminProduct } from '../../data/adminData';
import { productService } from '../../services/productService';

export const AdminProducts: React.FC = () => {
  // Products states
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  
  // Filtering & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Modal form states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'Add' | 'Edit' | 'View'>('Add');
  const [selectedProduct, setSelectedProduct] = useState<AdminProduct | null>(null);

  // Form values
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState(0);
  const [formOriginalPrice, setFormOriginalPrice] = useState(0);
  const [formCategory, setFormCategory] = useState('');
  const [formImage, setFormImage] = useState('');
  const [formSku, setFormSku] = useState('');
  const [formStock, setFormStock] = useState(0);
  const [formStatus, setFormStatus] = useState<'Active' | 'Draft' | 'Out of Stock'>('Active');
  const [formDescription, setFormDescription] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await productService.getAllProducts();
      const mapped = data.map((p: any) => ({
        id: p._id || p.id,
        name: p.name,
        price: p.salePrice && p.salePrice > 0 ? p.salePrice : p.price,
        originalPrice: p.price,
        category: p.category,
        image: p.thumbnail || '/media/product/1.jpg',
        sku: p.slug || p._id,
        description: p.description || '',
        stock: p.stock || 0,
        status: p.stock === 0 ? 'Out of Stock' : (p.status === 'in_stock' ? 'Active' : 'Draft'),
        rating: p.rating || 5,
        reviewsCount: p.reviewsCount || 0
      }));
      setProducts(mapped);
      
      const cats = Array.from(new Set(mapped.map((p: any) => p.category))) as string[];
      setCategories(cats.length > 0 ? cats : ['Earrings', 'Bracelets', 'Necklaces', 'Rings', 'Charms']);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Lấy danh sách sản phẩm thất bại.');
    } finally {
      setLoading(false);
    }
  };

  // Format currency helper
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter;
    
    let matchesStatus = true;
    if (statusFilter !== 'All') {
      matchesStatus = product.status === statusFilter;
    }
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Pagination calculation
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  // Open modal for adding
  const openAddModal = () => {
    setModalMode('Add');
    setSelectedProduct(null);
    setFormName('');
    setFormPrice(100);
    setFormOriginalPrice(120);
    setFormCategory(categories[0] || 'Earrings');
    setFormImage('/media/product/1.jpg'); // default mock image
    setFormSku('SKU-' + Math.floor(1000 + Math.random() * 9000));
    setFormStock(15);
    setFormStatus('Active');
    setFormDescription('Đây là mô tả mẫu cho trang sức sang trọng của Mojuri. Được chế tác tỉ mỉ từ những vật liệu tốt nhất.');
    setIsModalOpen(true);
  };

  // Open modal for editing
  const openEditModal = (product: AdminProduct) => {
    setModalMode('Edit');
    setSelectedProduct(product);
    setFormName(product.name);
    setFormPrice(product.price);
    setFormOriginalPrice(product.originalPrice || product.price);
    setFormCategory(product.category);
    setFormImage(product.image);
    setFormSku(product.sku);
    setFormStock(product.stock);
    setFormStatus(product.status);
    setFormDescription(product.description || '');
    setIsModalOpen(true);
  };

  // Open modal for viewing
  const openViewModal = (product: AdminProduct) => {
    setModalMode('View');
    setSelectedProduct(product);
    setFormName(product.name);
    setFormPrice(product.price);
    setFormOriginalPrice(product.originalPrice || product.price);
    setFormCategory(product.category);
    setFormImage(product.image);
    setFormSku(product.sku);
    setFormStock(product.stock);
    setFormStatus(product.status);
    setFormDescription(product.description || '');
    setIsModalOpen(true);
  };

  // Handle delete
  const handleDeleteProduct = async (productId: any) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      try {
        await productService.deleteProduct(productId);
        setProducts(prev => prev.filter(p => p.id !== productId));
        alert('Đã xóa sản phẩm thành công!');
      } catch (err: any) {
        alert(err.message || 'Xóa sản phẩm thất bại.');
      }
    }
  };

  // Form submission
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const productPayload = {
      name: formName,
      price: parseFloat(formOriginalPrice as any),
      salePrice: parseFloat(formPrice as any),
      category: formCategory,
      thumbnail: formImage || '/media/product/1.jpg',
      gallery: [formImage || '/media/product/1.jpg'],
      slug: formName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      stock: parseInt(formStock as any),
      status: formStock == 0 ? 'out_of_stock' : (formStatus === 'Active' ? 'in_stock' : 'out_of_stock'),
      description: formDescription,
      isTrending: false,
      isNew: true
    };

    try {
      if (modalMode === 'Add') {
        const created = await productService.createProduct(productPayload);
        const mappedCreated: AdminProduct = {
          id: created._id || created.id,
          name: created.name,
          price: created.salePrice && created.salePrice > 0 ? created.salePrice : created.price,
          originalPrice: created.price,
          category: created.category,
          image: created.thumbnail || '/media/product/1.jpg',
          sku: created.slug || created._id,
          description: created.description || '',
          stock: created.stock || 0,
          status: created.stock === 0 ? 'Out of Stock' : (created.status === 'in_stock' ? 'Active' : 'Draft'),
          rating: created.rating || 5,
          reviewsCount: created.reviewsCount || 0
        };
        setProducts(prev => [mappedCreated, ...prev]);
        alert('Đã thêm sản phẩm mới thành công!');
      } else if (modalMode === 'Edit' && selectedProduct) {
        const updated = await productService.updateProduct(selectedProduct.id as any, productPayload);
        const mappedUpdated: AdminProduct = {
          id: updated._id || updated.id,
          name: updated.name,
          price: updated.salePrice && updated.salePrice > 0 ? updated.salePrice : updated.price,
          originalPrice: updated.price,
          category: updated.category,
          image: updated.thumbnail || '/media/product/1.jpg',
          sku: updated.slug || updated._id,
          description: updated.description || '',
          stock: updated.stock || 0,
          status: updated.stock === 0 ? 'Out of Stock' : (updated.status === 'in_stock' ? 'Active' : 'Draft'),
          rating: updated.rating || 5,
          reviewsCount: updated.reviewsCount || 0
        };
        setProducts(prev => prev.map(p => p.id === selectedProduct.id ? mappedUpdated : p));
        alert('Đã cập nhật thông tin sản phẩm thành công!');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      alert(err.message || 'Thao tác sản phẩm thất bại.');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Active': return <span className="badge badge-success">Đang bán</span>;
      case 'Draft': return <span className="badge badge-warning">Bản nháp</span>;
      case 'Out of Stock': return <span className="badge badge-danger">Hết hàng</span>;
      default: return <span className="badge">{status}</span>;
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header-wrapper">
        <h1 className="page-title">Quản Lý Sản Phẩm</h1>
        <div className="admin-breadcrumb">
          <Link to="/admin" className="breadcrumb-item">Admin</Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-active">Sản phẩm</span>
        </div>
      </div>

      {/* Filter and Control Bar */}
      <div className="admin-card">
        <div className="card-body">
          <div className="filter-bar">
            <div className="filter-left">
              {/* Search */}
              <div className="search-input-wrapper">
                <i className="fa fa-search"></i>
                <input 
                  type="text" 
                  placeholder="Tìm theo tên sản phẩm hoặc SKU..." 
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                />
              </div>
              
              {/* Category selector */}
              <select 
                className="select-filter"
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">Tất cả danh mục</option>
                {categories.map((cat, idx) => (
                  <option key={idx} value={cat}>{cat}</option>
                ))}
              </select>

              {/* Status selector */}
              <select 
                className="select-filter"
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
              >
                <option value="All">Tất cả trạng thái</option>
                <option value="Active">Đang bán</option>
                <option value="Draft">Bản nháp</option>
                <option value="Out of Stock">Hết hàng</option>
              </select>
            </div>

            <div className="filter-right">
              <button className="btn-admin-primary" onClick={openAddModal}>
                <i className="fa fa-plus"></i>
                <span>Thêm sản phẩm</span>
              </button>
            </div>
          </div>

          {/* Products List Table */}
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th style={{ width: '80px' }}>Ảnh</th>
                  <th>Tên sản phẩm</th>
                  <th>SKU</th>
                  <th>Danh mục</th>
                  <th>Giá gốc / Bán</th>
                  <th>Tồn kho</th>
                  <th>Trạng thái</th>
                  <th style={{ width: '120px' }}>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '30px' }}>
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Đang tải sản phẩm...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-danger)' }}>
                      {error}
                    </td>
                  </tr>
                ) : currentItems.length > 0 ? (
                  currentItems.map((product) => (
                    <tr key={product.id}>
                      <td>
                        <img src={product.image} alt={product.name} className="table-img" />
                      </td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{product.name}</div>
                      </td>
                      <td><code>{product.sku}</code></td>
                      <td>{product.category}</td>
                      <td>
                        <span style={{ textDecoration: 'line-through', color: 'var(--admin-text-muted)', marginRight: '6px', fontSize: '12px' }}>
                          {formatCurrency(product.originalPrice)}
                        </span>
                        <span style={{ fontWeight: 700, color: 'var(--admin-primary)' }}>
                          {formatCurrency(product.price)}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600, color: product.stock <= 5 ? 'var(--admin-danger)' : 'inherit' }}>
                          {product.stock}
                        </span>
                      </td>
                      <td>{getStatusBadge(product.status)}</td>
                      <td>
                        <div className="actions-cell">
                          <button className="btn-icon" title="Xem chi tiết" onClick={() => openViewModal(product)}>
                            <i className="fa fa-eye"></i>
                          </button>
                          <button className="btn-icon btn-edit" title="Sửa thông tin" onClick={() => openEditModal(product)}>
                            <i className="fa fa-pencil"></i>
                          </button>
                          <button className="btn-icon btn-delete" title="Xóa" onClick={() => handleDeleteProduct(product.id)}>
                            <i className="fa fa-trash"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                      Không tìm thấy sản phẩm nào khớp với bộ lọc.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="admin-pagination">
              <span className="pagination-info">
                Hiển thị {indexOfFirstItem + 1} đến {Math.min(indexOfLastItem, totalItems)} trong tổng số {totalItems} sản phẩm
              </span>
              <ul className="pagination-list">
                <li>
                  <button 
                    className={`pagination-link ${currentPage === 1 ? 'disabled' : ''}`}
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                  >
                    <i className="fa fa-chevron-left"></i>
                  </button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <li key={page}>
                    <button 
                      className={`pagination-link ${currentPage === page ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  </li>
                ))}
                <li>
                  <button 
                    className={`pagination-link ${currentPage === totalPages ? 'disabled' : ''}`}
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                  >
                    <i className="fa fa-chevron-right"></i>
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit / View Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal-content">
            <div className="modal-header">
              <h4>
                {modalMode === 'Add' ? 'Thêm Sản Phẩm Mới' : 
                 modalMode === 'Edit' ? `Sửa Sản Phẩm: ${selectedProduct?.name}` : 'Chi Tiết Sản Phẩm'}
              </h4>
              <button className="close-modal-btn" onClick={() => setIsModalOpen(false)}>
                <i className="fa fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleFormSubmit}>
              <div className="modal-body">
                {/* Form fields */}
                <div className="admin-form-group">
                  <label>Tên sản phẩm *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    disabled={modalMode === 'View'}
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                  />
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label>Giá bán (USD) *</label>
                    <input 
                      type="number" 
                      className="admin-form-control" 
                      required 
                      min="0"
                      step="0.01"
                      disabled={modalMode === 'View'}
                      value={formPrice}
                      onChange={(e) => setFormPrice(parseFloat(e.target.value))}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Giá niêm yết (gốc) *</label>
                    <input 
                      type="number" 
                      className="admin-form-control" 
                      required 
                      min="0"
                      step="0.01"
                      disabled={modalMode === 'View'}
                      value={formOriginalPrice}
                      onChange={(e) => setFormOriginalPrice(parseFloat(e.target.value))}
                    />
                  </div>
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label>Danh mục *</label>
                    <select 
                      className="admin-form-control"
                      disabled={modalMode === 'View'}
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                    >
                      {categories.map((cat, idx) => (
                        <option key={idx} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div className="admin-form-group">
                    <label>Mã sản phẩm (SKU) *</label>
                    <input 
                      type="text" 
                      className="admin-form-control" 
                      required 
                      disabled={modalMode === 'View'}
                      value={formSku}
                      onChange={(e) => setFormSku(e.target.value)}
                    />
                  </div>
                </div>

                <div className="admin-form-row">
                  <div className="admin-form-group">
                    <label>Số lượng tồn kho *</label>
                    <input 
                      type="number" 
                      className="admin-form-control" 
                      required 
                      min="0"
                      disabled={modalMode === 'View'}
                      value={formStock}
                      onChange={(e) => setFormStock(parseInt(e.target.value))}
                    />
                  </div>
                  <div className="admin-form-group">
                    <label>Trạng thái *</label>
                    <select 
                      className="admin-form-control"
                      disabled={modalMode === 'View'}
                      value={formStatus}
                      onChange={(e) => setFormStatus(e.target.value as any)}
                    >
                      <option value="Active">Đang bán</option>
                      <option value="Draft">Bản nháp</option>
                      <option value="Out of Stock">Hết hàng</option>
                    </select>
                  </div>
                </div>

                <div className="admin-form-group">
                  <label>Đường dẫn ảnh sản phẩm *</label>
                  <input 
                    type="text" 
                    className="admin-form-control" 
                    required 
                    disabled={modalMode === 'View'}
                    value={formImage}
                    onChange={(e) => setFormImage(e.target.value)}
                  />
                  {formImage && (
                    <div style={{ marginTop: '10px' }}>
                      <label style={{ fontSize: '11px', color: 'var(--admin-text-muted)' }}>Xem trước ảnh:</label>
                      <div>
                        <img 
                          src={formImage} 
                          alt="Preview" 
                          style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--admin-border-color)' }} 
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=No+Image';
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="admin-form-group">
                  <label>Mô tả chi tiết sản phẩm</label>
                  <textarea 
                    className="admin-form-control" 
                    rows={4}
                    disabled={modalMode === 'View'}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="modal-footer">
                <button type="button" className="btn-admin-secondary" onClick={() => setIsModalOpen(false)}>
                  Đóng
                </button>
                {modalMode !== 'View' && (
                  <button type="submit" className="btn-admin-primary">
                    {modalMode === 'Add' ? 'Lưu sản phẩm' : 'Lưu thay đổi'}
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
