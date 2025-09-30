import React from 'react';
import { Heart, Github, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
          {/* Información de la aplicación */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span className="flex items-center space-x-1">
              <span>Hecho con</span>
              <Heart size={14} className="text-red-500 fill-current" />
              <span>para productividad</span>
            </span>
          </div>

          {/* Enlaces y versión */}
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span className="hidden sm:inline">TaskFlow v1.0.0</span>
            
            <div className="flex items-center space-x-2">
              <button 
                className="p-1 rounded hover:bg-gray-100 transition-colors"
                title="Ver en GitHub"
              >
                <Github size={16} />
              </button>
              
              <button 
                className="p-1 rounded hover:bg-gray-100 transition-colors"
                title="Sitio web"
              >
                <Globe size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Estado PWA */}
        <div className="mt-2 pt-2 border-t border-gray-100 flex items-center justify-center">
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <span>PWA Activa - Funciona sin conexión</span>
          </div>
        </div>
      </div>
    </footer>
  );
}