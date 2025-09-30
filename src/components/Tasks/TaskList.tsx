import React from 'react';
import { Task } from '../../types/Task';
import TaskItem from './TaskItem';
import { Clock, CheckCircle, AlertCircle } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  loading?: boolean;
}

export default function TaskList({ 
  tasks, 
  onToggleTask, 
  onDeleteTask, 
  onUpdateTask,
  loading = false 
}: TaskListProps) {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg p-4 border border-gray-200 animate-pulse">
            <div className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-gray-300 rounded"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-300 rounded w-3/4"></div>
                <div className="h-3 bg-gray-300 rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
          <CheckCircle size={32} className="text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No hay tareas</h3>
        <p className="text-gray-500 mb-4">
          Parece que no tienes tareas que coincidan con tus filtros actuales.
        </p>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          Crear nueva tarea
        </button>
      </div>
    );
  }

  // Agrupar tareas por estado
  const pendingTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);
  
  // Tareas vencidas
  const overdueTasks = pendingTasks.filter(task => 
    task.dueDate && new Date(task.dueDate) < new Date()
  );

  return (
    <div className="space-y-6">
      {/* Tareas vencidas */}
      {overdueTasks.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <AlertCircle size={20} className="text-red-500" />
            <h2 className="text-lg font-semibold text-red-700">
              Vencidas ({overdueTasks.length})
            </h2>
          </div>
          <div className="space-y-3">
            {overdueTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
                onUpdate={onUpdateTask}
                isOverdue={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Tareas pendientes */}
      {pendingTasks.filter(task => !overdueTasks.includes(task)).length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Clock size={20} className="text-blue-500" />
            <h2 className="text-lg font-semibold text-gray-900">
              Pendientes ({pendingTasks.length - overdueTasks.length})
            </h2>
          </div>
          <div className="space-y-3">
            {pendingTasks
              .filter(task => !overdueTasks.includes(task))
              .map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={onToggleTask}
                  onDelete={onDeleteTask}
                  onUpdate={onUpdateTask}
                />
              ))}
          </div>
        </div>
      )}

      {/* Tareas completadas */}
      {completedTasks.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <CheckCircle size={20} className="text-green-500" />
            <h2 className="text-lg font-semibold text-gray-900">
              Completadas ({completedTasks.length})
            </h2>
          </div>
          <div className="space-y-3">
            {completedTasks.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggleTask}
                onDelete={onDeleteTask}
                onUpdate={onUpdateTask}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}