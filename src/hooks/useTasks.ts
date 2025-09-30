import { useState, useEffect, useCallback } from 'react';
import { Task, TaskCategory, TaskFilter } from '../types/Task';

// Datos de ejemplo para simulación
const INITIAL_CATEGORIES: TaskCategory[] = [
  { id: '1', name: 'Trabajo', color: '#2563EB', icon: 'briefcase' },
  { id: '2', name: 'Personal', color: '#10B981', icon: 'user' },
  { id: '3', name: 'Estudios', color: '#F59E0B', icon: 'book-open' },
  { id: '4', name: 'Hogar', color: '#DC2626', icon: 'home' }
];

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Completar informe mensual',
    description: 'Revisar métricas y preparar presentación para la reunión del equipo',
    completed: false,
    priority: 'high',
    category: 'Trabajo',
    dueDate: '2025-01-15',
    createdAt: '2025-01-10T10:00:00Z',
    updatedAt: '2025-01-10T10:00:00Z'
  },
  {
    id: '2',
    title: 'Comprar víveres',
    description: 'Lista de supermercado para la semana',
    completed: true,
    priority: 'medium',
    category: 'Personal',
    dueDate: '2025-01-12',
    createdAt: '2025-01-09T15:30:00Z',
    updatedAt: '2025-01-11T18:45:00Z'
  },
  {
    id: '3',
    title: 'Estudiar React Hooks',
    description: 'Repasar useEffect, useState y custom hooks',
    completed: false,
    priority: 'medium',
    category: 'Estudios',
    dueDate: '2025-01-14',
    createdAt: '2025-01-08T20:15:00Z',
    updatedAt: '2025-01-08T20:15:00Z'
  },
  {
    id: '4',
    title: 'Reparar grifo de la cocina',
    description: 'Contactar fontanero o revisar si es algo simple',
    completed: false,
    priority: 'low',
    category: 'Hogar',
    dueDate: null,
    createdAt: '2025-01-07T12:20:00Z',
    updatedAt: '2025-01-07T12:20:00Z'
  }
];

const STORAGE_KEYS = {
  TASKS: 'taskflow-tasks',
  CATEGORIES: 'taskflow-categories'
};

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<TaskCategory[]>([]);
  const [filter, setFilter] = useState<TaskFilter>({});
  const [loading, setLoading] = useState(true);

  // Cargar datos del localStorage al inicializar
  useEffect(() => {
    const loadData = async () => {
      try {
        const storedTasks = localStorage.getItem(STORAGE_KEYS.TASKS);
        const storedCategories = localStorage.getItem(STORAGE_KEYS.CATEGORIES);

        if (storedTasks) {
          setTasks(JSON.parse(storedTasks));
        } else {
          setTasks(INITIAL_TASKS);
          localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(INITIAL_TASKS));
        }

        if (storedCategories) {
          setCategories(JSON.parse(storedCategories));
        } else {
          setCategories(INITIAL_CATEGORIES);
          localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
        }

        // Simular carga de datos para mostrar loading
        await new Promise(resolve => setTimeout(resolve, 500));
        setLoading(false);

        // Notificar al service worker sobre las tareas para cache
        if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({
            type: 'CACHE_TASKS',
            tasks: JSON.parse(storedTasks || JSON.stringify(INITIAL_TASKS))
          });
        }
      } catch (error) {
        console.error('Error cargando datos:', error);
        setTasks(INITIAL_TASKS);
        setCategories(INITIAL_CATEGORIES);
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Guardar tareas en localStorage cuando cambien
  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
    }
  }, [tasks]);

  // Guardar categorías en localStorage cuando cambien
  useEffect(() => {
    if (categories.length > 0) {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    }
  }, [categories]);

  // Filtrar tareas según los criterios
  const filteredTasks = tasks.filter(task => {
    if (filter.category && task.category !== filter.category) return false;
    if (filter.priority && task.priority !== filter.priority) return false;
    if (filter.completed !== undefined && task.completed !== filter.completed) return false;
    if (filter.search) {
      const searchLower = filter.search.toLowerCase();
      return task.title.toLowerCase().includes(searchLower) ||
             task.description.toLowerCase().includes(searchLower);
    }
    return true;
  });

  // Crear nueva tarea
  const addTask = useCallback((taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setTasks(prev => [newTask, ...prev]);
    return newTask;
  }, []);

  // Actualizar tarea existente
  const updateTask = useCallback((id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, ...updates, updatedAt: new Date().toISOString() }
        : task
    ));
  }, []);

  // Alternar estado completado de tarea
  const toggleTask = useCallback((id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id 
        ? { ...task, completed: !task.completed, updatedAt: new Date().toISOString() }
        : task
    ));
  }, []);

  // Eliminar tarea
  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  // Estadísticas de tareas
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => 
      !t.completed && 
      t.dueDate && 
      new Date(t.dueDate) < new Date()
    ).length
  };

  return {
    tasks: filteredTasks,
    categories,
    filter,
    setFilter,
    loading,
    stats,
    addTask,
    updateTask,
    toggleTask,
    deleteTask
  };
}