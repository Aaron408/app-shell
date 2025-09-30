import React from 'react';
import { Search, Filter, Dessert as SortDesc } from 'lucide-react';
import { TaskFilter } from '../../types/Task';

interface TaskFiltersProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
  categories: string[];
}

export default function TaskFilters({ filter, onFilterChange, categories }: TaskFiltersProps) {
  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
          <Filter size={20} />
          <span>Filtros</span>
        </h2>
        
        <button
          onClick={() => onFilterChange({})}
          className="text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          Limpiar filtros
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Búsqueda */}
        <div className="sm:col-span-2 lg:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Buscar tareas
          </label>
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={filter.search || ''}
              onChange={(e) => onFilterChange({ ...filter, search: e.target.value })}
              placeholder="Buscar por título..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Categoría */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Categoría
          </label>
          <select
            value={filter.category || ''}
            onChange={(e) => onFilterChange({ ...filter, category: e.target.value || undefined })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Todas las categorías</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>

        {/* Prioridad */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Prioridad
          </label>
          <select
            value={filter.priority || ''}
            onChange={(e) => onFilterChange({ ...filter, priority: e.target.value as any || undefined })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Todas las prioridades</option>
            <option value="high">Alta</option>
            <option value="medium">Media</option>
            <option value="low">Baja</option>
          </select>
        </div>
      </div>

      {/* Filtros de estado */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Estado
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { value: undefined, label: 'Todas', active: filter.completed === undefined },
            { value: false, label: 'Pendientes', active: filter.completed === false },
            { value: true, label: 'Completadas', active: filter.completed === true }
          ].map(({ value, label, active }) => (
            <button
              key={label}
              onClick={() => onFilterChange({ ...filter, completed: value })}
              className={`
                px-4 py-2 rounded-full text-sm font-medium transition-colors
                ${active 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }
              `}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Indicador de filtros activos */}
      {Object.keys(filter).some(key => filter[key as keyof TaskFilter]) && (
        <div className="flex items-center space-x-2 text-sm text-blue-600 bg-blue-50 px-3 py-2 rounded-lg">
          <Filter size={16} />
          <span>
            {Object.keys(filter).filter(key => filter[key as keyof TaskFilter]).length} filtro(s) activo(s)
          </span>
        </div>
      )}
    </div>
  );
}