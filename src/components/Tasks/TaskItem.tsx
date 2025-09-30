import React, { useState } from 'react';
import { Task } from '../../types/Task';
import { Check, Trash2, CreditCard as Edit3, Calendar, Flag, Clock, MoreVertical } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  isOverdue?: boolean;
}

const priorityColors = {
  low: 'text-gray-500 bg-gray-100',
  medium: 'text-yellow-700 bg-yellow-100',
  high: 'text-red-700 bg-red-100'
};

const priorityLabels = {
  low: 'Baja',
  medium: 'Media', 
  high: 'Alta'
};

export default function TaskItem({ 
  task, 
  onToggle, 
  onDelete, 
  onUpdate, 
  isOverdue = false 
}: TaskItemProps) {
  const [showActions, setShowActions] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Hoy';
    if (diffDays === 1) return 'Mañana';
    if (diffDays === -1) return 'Ayer';
    if (diffDays < 0) return `Hace ${Math.abs(diffDays)} días`;
    if (diffDays <= 7) return `En ${diffDays} días`;
    
    return date.toLocaleDateString('es-ES', { 
      day: 'numeric', 
      month: 'short' 
    });
  };

  const handleSaveEdit = () => {
    if (editTitle.trim() !== task.title) {
      onUpdate(task.id, { title: editTitle.trim() });
    }
    setIsEditing(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setEditTitle(task.title);
      setIsEditing(false);
    }
  };

  return (
    <div className={`
      group bg-white rounded-lg p-4 border transition-all duration-200 hover:shadow-md
      ${task.completed ? 'border-gray-200 bg-gray-50' : 'border-gray-200'}
      ${isOverdue ? 'border-red-200 bg-red-50' : ''}
    `}>
      <div className="flex items-start space-x-3">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          className={`
            flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 transition-colors
            ${task.completed 
              ? 'bg-green-500 border-green-500 text-white' 
              : 'border-gray-300 hover:border-green-500'
            }
          `}
        >
          {task.completed && <Check size={14} />}
        </button>

        {/* Contenido de la tarea */}
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleSaveEdit}
              onKeyDown={handleKeyPress}
              className="w-full text-lg font-medium bg-transparent border-none outline-none focus:ring-2 focus:ring-blue-500 rounded p-1 -ml-1"
              autoFocus
            />
          ) : (
            <h3 
              className={`
                text-lg font-medium cursor-pointer transition-colors
                ${task.completed ? 'text-gray-500 line-through' : 'text-gray-900 hover:text-blue-600'}
              `}
              onClick={() => !task.completed && setIsEditing(true)}
            >
              {task.title}
            </h3>
          )}
          
          {task.description && (
            <p className={`text-sm mt-1 ${task.completed ? 'text-gray-400' : 'text-gray-600'}`}>
              {task.description}
            </p>
          )}

          {/* Meta información */}
          <div className="flex items-center space-x-4 mt-2">
            {/* Categoría */}
            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
              {task.category}
            </span>

            {/* Prioridad */}
            <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${priorityColors[task.priority]}`}>
              <Flag size={12} />
              <span>{priorityLabels[task.priority]}</span>
            </span>

            {/* Fecha de vencimiento */}
            {task.dueDate && (
              <span className={`inline-flex items-center space-x-1 text-xs ${
                isOverdue ? 'text-red-600' : 'text-gray-500'
              }`}>
                <Calendar size={12} />
                <span>{formatDate(task.dueDate)}</span>
              </span>
            )}

            {/* Tiempo desde creación */}
            <span className="inline-flex items-center space-x-1 text-xs text-gray-400">
              <Clock size={12} />
              <span>{formatDate(task.createdAt)}</span>
            </span>
          </div>
        </div>

        {/* Acciones */}
        <div className="flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 rounded-md text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
            title="Editar tarea"
          >
            <Edit3 size={16} />
          </button>
          
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 rounded-md text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
            title="Eliminar tarea"
          >
            <Trash2 size={16} />
          </button>

          <button
            onClick={() => setShowActions(!showActions)}
            className="p-2 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-50 transition-colors"
            title="Más opciones"
          >
            <MoreVertical size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}