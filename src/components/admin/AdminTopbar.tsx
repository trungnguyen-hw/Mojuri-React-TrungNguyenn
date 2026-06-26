import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../../context/ShopContext';

interface AdminTopbarProps {
  onToggleSidebar: () => void;
  adminName?: string;
  adminRole?: string;
  adminAvatar?: string;
}

export const AdminTopbar: React.FC<AdminTopbarProps> = ({
  onToggleSidebar,
  adminName = 'Nguyen Van Admin',
  adminRole = 'Administrator',
  adminAvatar = 'https://i.pravatar.cc/150?img=68',
}) => {
  const navigate = useNavigate();
  const shopContext = useShop();

  const handleLogout = () => {
    // If shop context has logoutUser, invoke it
    if (shopContext && typeof shopContext.logoutUser === 'function') {
      shopContext.logoutUser();
    }
    alert('Đăng xuất thành công khỏi hệ thống quản trị!');
    navigate('/');
  };

  return (
    <header className="admin-topbar">
      <div className="topbar-left">
        <button 
          className="toggle-sidebar-btn" 
          onClick={onToggleSidebar}
          aria-label="Toggle Sidebar"
        >
          <i className="fa fa-bars"></i>
        </button>
        
        <div className="topbar-search">
          <i className="fa fa-search"></i>
          <input type="text" placeholder="Tìm kiếm nhanh hệ thống..." />
        </div>
      </div>
      
      <div className="topbar-right">
        <button className="topbar-btn" aria-label="Notifications">
          <i className="fa fa-bell-o"></i>
          <span className="notification-badge"></span>
        </button>
        
        <div className="topbar-user">
          <img src={adminAvatar} alt={adminName} className="topbar-avatar" />
          <div className="topbar-user-info">
            <span className="topbar-username">{adminName}</span>
            <span className="topbar-role">{adminRole}</span>
          </div>
        </div>
        
        <button 
          className="logout-btn" 
          onClick={handleLogout}
          aria-label="Log Out"
        >
          <i className="fa fa-sign-out"></i>
          <span>Đăng xuất</span>
        </button>
      </div>
    </header>
  );
};
