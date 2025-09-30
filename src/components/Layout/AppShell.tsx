import React, { ReactNode } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

interface AppShellProps {
  children: ReactNode;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

export default function AppShell({ children, sidebarOpen, setSidebarOpen }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col overflow-x-hidden">
      {/* Header fijo */}
      <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <div className="flex flex-1 relative">
        {/* Sidebar responsive */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        {/* Área de contenido principal */}
        <main className="flex-1 flex flex-col min-h-0 min-w-0 w-full lg:w-auto">
          <div className="flex-1 p-4 lg:p-6 overflow-x-auto">
            <div className="max-w-full">
              {children}
            </div>
          </div>
          
          {/* Footer */}
          <Footer />
        </main>
      </div>
      
      {/* Overlay para móvil cuando sidebar está abierto */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}