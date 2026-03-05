import React from 'react';
import { Sidebar } from './Sidebar';

interface DashboardLayoutProps {
  children: React.ReactNode;
  currentPage: string;
  onLogout: () => void;
}

export function DashboardLayout({ children, currentPage, onLogout }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen" style={{ background: 'var(--background)', position: 'relative' }}>
      {/* Subtle blob background element */}
      <div
        style={{
          position: 'fixed',
          bottom: '-80px',
          right: '-80px',
          width: '350px',
          height: '300px',
          background: '#D4A843',
          borderRadius: '60% 40% 70% 50% / 50% 60% 40% 70%',
          opacity: 0.08,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'fixed',
          top: '-60px',
          right: '30%',
          width: '250px',
          height: '200px',
          background: '#C17B5A',
          borderRadius: '40% 60% 50% 70% / 60% 40% 70% 50%',
          opacity: 0.07,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <Sidebar currentPage={currentPage} onLogout={onLogout} />
      <main className="flex-1 overflow-auto" style={{ position: 'relative', zIndex: 1 }}>
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
