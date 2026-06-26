import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { QuickViewModal } from '../components/QuickViewModal';
import { ChatBox } from '../components/ChatBox';

export const ClientLayout: React.FC = () => {
  return (
    <div id="page" className="hfeed page-wrapper">
      <Header />
      <Outlet />
      <Footer />
      <QuickViewModal />
      <ChatBox />
    </div>
  );
};
