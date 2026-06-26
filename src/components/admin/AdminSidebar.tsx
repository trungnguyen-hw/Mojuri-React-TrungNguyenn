import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface AdminSidebarProps {
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpenMobile, onCloseMobile }) => {
  const location = useLocation();
  const currentPath = location.pathname;

  const menuItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: 'fa fa-dashboard' },
    { path: '/admin/products', label: 'Quản lý sản phẩm', icon: 'fa fa-cube' },
    { path: '/admin/categories', label: 'Danh mục', icon: 'fa fa-list' },
    { path: '/admin/orders', label: 'Đơn hàng', icon: 'fa fa-shopping-cart' },
    { path: '/admin/customers', label: 'Khách hàng', icon: 'fa fa-users' },
    { path: '/admin/users', label: 'Người dùng', icon: 'fa fa-user-circle-o' },
    { path: '/admin/blogs', label: 'Bài viết / Blog', icon: 'fa fa-file-text-o' },
    { path: '/admin/contacts', label: 'Quản lý liên hệ', icon: 'fa fa-envelope-o' },
    { path: '/admin/banners', label: 'Banner / Slider', icon: 'fa fa-sliders' },
    { path: '/admin/reviews', label: 'Đánh giá', icon: 'fa fa-star-o' },
    { path: '/admin/settings', label: 'Cài đặt hệ thống', icon: 'fa fa-cog' },
  ];

  const isActive = (path: string) => {
    return currentPath === path;
  };

  return (
    <aside className={`admin-sidebar ${isOpenMobile ? 'show-mobile' : ''}`}>
      <div className="sidebar-logo">
        <Link to="/admin/dashboard">
          <img src="/media/logo-white.png" alt="Mojuri Admin Logo" />
        </Link>
        <button className="close-sidebar-btn" onClick={onCloseMobile} aria-label="Close Sidebar">
          <i className="fa fa-times"></i>
        </button>
      </div>
      
      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.path} className={`sidebar-item ${isActive(item.path) ? 'active' : ''}`} onClick={onCloseMobile}>
            <Link to={item.path} className="sidebar-link">
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
        
        <div className="sidebar-divider"></div>
        
        <li className="sidebar-item">
          <Link to="/" className="sidebar-link">
            <i className="fa fa-home"></i>
            <span>Quay lại trang chủ</span>
          </Link>
        </li>
      </ul>
    </aside>
  );
};
