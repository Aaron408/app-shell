import React, { useState, useEffect } from 'react';
import AppShell from './components/Layout/AppShell';
import TaskList from './components/Tasks/TaskList';
import TaskStats from './components/Tasks/TaskStats';
import TaskFilters from './components/Tasks/TaskFilters';
import InstallPrompt from './components/PWA/InstallPrompt';
import ConnectionStatus from './components/PWA/ConnectionStatus';
import { useTasks } from './hooks/useTasks';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState<'tasks' | 'stats'>('tasks');
  
  const {
    tasks,
    categories,
    filter,
    setFilter,
    loading,
    stats,
    addTask,
    updateTask,
    toggleTask,
    deleteTask
  } = useTasks();

  // Registrar Service Worker
  useEffect(() => {
    // Solo registrar Service Worker en entornos que lo soporten
    if ('serviceWorker' in navigator && !window.location.hostname.includes('stackblitz')) {
      window.addEventListener('load', async () => {
        try {
          const registration = await navigator.serviceWorker.register('/sw.js', {
            scope: '/'
          });
          
          console.log('Service Worker registrado exitosamente:', registration);
          
          // Manejar actualizaciones del Service Worker
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  console.log('Nueva versión de la PWA disponible');
                  // Aquí se puede mostrar una notificación al usuario
                }
              });
            }
          });
        } catch (error) {
          // Solo mostrar error si no es un problema de soporte del entorno
          if (!error.message?.includes('not yet supported')) {
            console.error('Error al registrar Service Worker:', error);
          }
        }
      });
    } else if (!('serviceWorker' in navigator)) {
      console.log('Service Workers no soportados en este navegador');
    } else {
      console.log('Service Workers deshabilitados en entorno de desarrollo');
    }
  }, []);

  // Manejar cambios de conectividad
  useEffect(() => {
    const handleOnline = () => {
      console.log('Aplicación online - sincronizando datos...');
      // Aquí se podría implementar sincronización con servidor
    };

    const handleOffline = () => {
      console.log('Aplicación offline - modo local activado');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const categoryNames = categories.map(cat => cat.name);

  return (
    <AppShell sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}>
      <div className="w-full max-w-7xl mx-auto space-y-6 px-0 lg:px-0">
        {/* Header de la vista */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="min-w-0">
            <h1 className="text-xl lg:text-2xl font-bold text-gray-900 break-words">Dashboard de Tareas</h1>
            <p className="text-gray-600 mt-1 text-sm lg:text-base">
              Gestiona tus tareas de forma eficiente y productiva
            </p>
          </div>
          
          <div className="flex items-center space-x-2 flex-shrink-0">
            <button
              onClick={() => setCurrentView('stats')}
              className={`px-3 py-2 lg:px-4 lg:py-2 rounded-lg font-medium transition-colors text-sm lg:text-base ${
                currentView === 'stats'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Estadísticas
            </button>
            <button
              onClick={() => setCurrentView('tasks')}
              className={`px-3 py-2 lg:px-4 lg:py-2 rounded-lg font-medium transition-colors text-sm lg:text-base ${
                currentView === 'tasks'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Tareas
            </button>
          </div>
        </div>

        {/* Contenido principal */}
        {currentView === 'stats' ? (
          <TaskStats stats={stats} />
        ) : (
          <div className="space-y-6">
            {/* Filtros */}
            <TaskFilters
              filter={filter}
              onFilterChange={setFilter}
              categories={categoryNames}
            />

            {/* Lista de tareas */}
            <div className="bg-white rounded-lg border border-gray-200">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Mis Tareas ({tasks.length})
                  </h2>
                  
                  {!loading && tasks.length > 0 && (
                    <div className="text-sm text-gray-500">
                      {stats.completed} de {stats.total} completadas
                    </div>
                  )}
                </div>

                <TaskList
                  tasks={tasks}
                  onToggleTask={toggleTask}
                  onDeleteTask={deleteTask}
                  onUpdateTask={updateTask}
                  loading={loading}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Componentes PWA */}
      <InstallPrompt />
      <ConnectionStatus />
    </AppShell>
  );
}

export default App;