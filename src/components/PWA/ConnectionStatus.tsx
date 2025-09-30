import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';

export default function ConnectionStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showOfflineMessage, setShowOfflineMessage] = useState(false);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowOfflineMessage(false);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowOfflineMessage(true);
      
      // Ocultar mensaje después de 5 segundos
      setTimeout(() => {
        setShowOfflineMessage(false);
      }, 5000);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Mostrar notificación cuando se vuelve online
  useEffect(() => {
    if (isOnline && showOfflineMessage === false) {
      // Solo mostrar si se recuperó la conexión
      const wasOffline = localStorage.getItem('was-offline');
      if (wasOffline === 'true') {
        setShowOfflineMessage(true);
        localStorage.removeItem('was-offline');
        
        setTimeout(() => {
          setShowOfflineMessage(false);
        }, 3000);
      }
    } else if (!isOnline) {
      localStorage.setItem('was-offline', 'true');
    }
  }, [isOnline]);

  if (!showOfflineMessage) {
    return null;
  }

  return (
    <div className={`
      fixed top-20 right-4 z-50 max-w-sm
      ${isOnline ? 'animate-slide-in-right' : 'animate-slide-in-right'}
    `}>
      <div className={`
        rounded-lg shadow-lg border p-4 transition-all duration-300
        ${isOnline 
          ? 'bg-green-50 border-green-200 text-green-800' 
          : 'bg-orange-50 border-orange-200 text-orange-800'
        }
      `}>
        <div className="flex items-center space-x-3">
          <div className={`
            w-8 h-8 rounded-lg flex items-center justify-center
            ${isOnline ? 'bg-green-100' : 'bg-orange-100'}
          `}>
            {isOnline ? (
              <Wifi size={18} className="text-green-600" />
            ) : (
              <WifiOff size={18} className="text-orange-600" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold mb-1">
              {isOnline ? 'Conexión restaurada' : 'Sin conexión a internet'}
            </h3>
            <p className="text-xs opacity-80">
              {isOnline 
                ? 'Los datos se han sincronizado correctamente.'
                : 'La app funciona offline. Los cambios se guardarán localmente.'
              }
            </p>
            
            {!isOnline && (
              <button
                onClick={() => window.location.reload()}
                className="flex items-center space-x-1 mt-2 text-xs font-medium hover:underline"
              >
                <RefreshCw size={12} />
                <span>Intentar reconectar</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}