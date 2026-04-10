import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import { useUIStore } from '../../store/index.js';

export default function AppLayout() {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen);
  return (
    <div className="app-layout">
      <Sidebar collapsed={!sidebarOpen} />
      <div className="main-area">
        <Topbar />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
