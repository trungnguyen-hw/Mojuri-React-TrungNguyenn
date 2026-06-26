import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { AdminSidebar } from '../components/admin/AdminSidebar';
import { AdminTopbar } from '../components/admin/AdminTopbar';
import { useShop } from '../context/ShopContext';
import '../styles/admin.css';

export const AdminLayout: React.FC = () => {
  const { user } = useShop();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);

  // Protect route & Apply admin-body class
  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
    }
    document.body.classList.add('admin-body');
    return () => {
      document.body.classList.remove('admin-body');
    };
  }, [user, navigate]);

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 991) {
      setSidebarMobileOpen(!sidebarMobileOpen);
    } else {
      setSidebarCollapsed(!sidebarCollapsed);
    }
  };

  const handleCloseMobile = () => {
    setSidebarMobileOpen(false);
  };

  return (
    <div className="admin-layout">
      {/* Sidebar navigation */}
      <AdminSidebar 
        isOpenMobile={sidebarMobileOpen} 
        onCloseMobile={handleCloseMobile} 
      />
      
      {/* Main content viewport */}
      <div className={`admin-content-wrapper ${sidebarCollapsed ? 'expanded' : ''}`}>
        <AdminTopbar onToggleSidebar={handleToggleSidebar} />
        
        <main className="admin-main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
