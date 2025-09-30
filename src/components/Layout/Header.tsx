import React from 'react';
import { Menu, Bell, User, Wifi, WifiOff } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  const [isOnline, setIsOnline] = React.useState(navigator.onLine);

  React.useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30 w-full">
      <div className="flex items-center justify-between px-3 sm:px-4 py-3 max-w-full overflow-hidden">
        {/* Lado izquierdo - Menú y Logo */}
        <div className="flex items-center space-x-2 sm:space-x-4 min-w-0">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 lg:hidden transition-colors flex-shrink-0"
            aria-label="Abrir menú"
          >
            <Menu size={20} />
          </button>
          
          <div className="flex items-center space-x-2 min-w-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="sm:w-5 sm:h-5">
                <path d="M9 11l3 3L22 4" />
              </svg>
            </div>
            <h1 className="text-lg sm:text-xl font-bold text-gray-900 hidden xs:block truncate">TaskFlow</h1>
          </div>
        </div>

        {/* Centro - Indicador de conexión */}
        <div className="hidden md:flex items-center space-x-2">
          {isOnline ? (
            <div className="flex items-center space-x-1 text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm">
              <Wifi size={16} />
              <span>En línea</span>
            </div>
          ) : (
            <div className="flex items-center space-x-1 text-orange-600 bg-orange-50 px-3 py-1 rounded-full text-sm">
              <WifiOff size={16} />
              <span>Sin conexión</span>
            </div>
          )}
        </div>

        {/* Lado derecho - Acciones de usuario */}
        <div className="flex items-center space-x-1 sm:space-x-2 flex-shrink-0">
          
          
          {/* Indicador móvil de conexión */}
          <div className="md:hidden ml-1">
            {isOnline ? (
              <Wifi size={16} className="text-green-600" />
            ) : (
              <WifiOff size={16} className="text-orange-600" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}