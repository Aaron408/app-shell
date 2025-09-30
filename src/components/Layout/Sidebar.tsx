import React from 'react';
import { Home, CheckSquare, Calendar, BarChart3, Settings, X, Plus } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  { icon: Home, label: 'Dashboard', active: true, count: 3 },
  // { icon: CheckSquare, label: 'Mis Tareas', count: 12 },
  // { icon: Calendar, label: 'Calendario', count: 3 },
  // { icon: BarChart3, label: 'Estadísticas' },
  // { icon: Settings, label: 'Configuración' }
];

const categories = [
  { name: 'Trabajo', color: 'bg-blue-500', count: 8 },
  { name: 'Personal', color: 'bg-green-500', count: 3 },
  { name: 'Estudios', color: 'bg-yellow-500', count: 2 },
  { name: 'Hogar', color: 'bg-red-500', count: 1 }
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      <nav className={`
        fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out lg:transform-none
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          {/* Header del sidebar */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
            <h2 className="text-lg font-semibold text-gray-900">Menú</h2>
            <button
              onClick={onClose}
              className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Navegación principal */}
          <div className="flex-1 py-4 overflow-y-auto">
            <nav className="px-4 space-y-2">
              {navigationItems.map((item) => (
                <a
                  key={item.label}
                  href="#"
                  className={`
                    flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors
                    ${item.active 
                      ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-700 ml-0 pl-2' 
                      : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <item.icon size={20} />
                    <span>{item.label}</span>
                  </div>
                  {item.count && (
                    <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {item.count}
                    </span>
                  )}
                </a>
              ))}
            </nav>

            {/* Separador */}
            <div className="border-t border-gray-200 my-4 mx-4"></div>

            {/* Categorías */}
            {/* <div className="px-4">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Categorías
                </h3>
                <button className="p-1 rounded text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                  <Plus size={16} />
                </button>
              </div>
              
              <div className="space-y-2">
                {categories.map((category) => (
                  <a
                    key={category.name}
                    href="#"
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${category.color}`}></div>
                      <span>{category.name}</span>
                    </div>
                    <span className="text-xs text-gray-500">{category.count}</span>
                  </a>
                ))}
              </div>
            </div> */}
          </div>

          {/* Botón de nueva tarea */}
          <div className="p-4 border-t border-gray-200">
            <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
              <Plus size={20} />
              <span>Nueva Tarea</span>
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}