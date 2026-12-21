import { useEffect } from 'react';
import { Outlet } from 'react-router';
import { Sidebar } from './Sidebar';
import { useUIStore, uiStore } from '../core/store/uiStore';
import './layout.css';

export function AppLayout() {
  const { isSidebarOpen } = useUIStore();

  useEffect(() => {
    if (window.matchMedia('(max-width: 760px)').matches) uiStore.setSidebarOpen(false);
  }, []);

  return (
    <div className={`app-shell ${isSidebarOpen ? '' : 'app-shell--sidebar-closed'}`}>
      <Sidebar />
      <div className="app-main">
        <header className="mobile-header">
          <button className="icon-button" type="button" onClick={() => uiStore.setSidebarOpen(true)} aria-label="Открыть меню">☰</button>
          <span className="brand-mark">IA</span>
          <strong>InterviewAI</strong>
        </header>
        <main className="page-content"><Outlet /></main>
      </div>
      {isSidebarOpen && <button className="sidebar-backdrop" type="button" aria-label="Закрыть меню" onClick={() => uiStore.setSidebarOpen(false)} />}
    </div>
  );
}
