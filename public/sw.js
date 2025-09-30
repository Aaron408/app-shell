// TaskFlow Service Worker - Versión 1.0.0
const CACHE_NAME = 'taskflow-v1';
const STATIC_CACHE_NAME = 'taskflow-static-v1';
const DYNAMIC_CACHE_NAME = 'taskflow-dynamic-v1';

// Archivos críticos del App Shell para cache inicial
const APP_SHELL_FILES = [
  '/',
  '/index.html',
  '/src/main.tsx',
  '/src/App.tsx',
  '/src/index.css',
  '/manifest.json'
];

// Archivos estáticos adicionales
const STATIC_FILES = [
  '/vite.svg',
  'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
];

// Instalación del Service Worker
self.addEventListener('install', (event) => {
  console.log('Service Worker: Instalando...');
  
  event.waitUntil(
    Promise.all([
      // Cache del App Shell
      caches.open(CACHE_NAME).then((cache) => {
        console.log('Service Worker: Cacheando App Shell');
        return cache.addAll(APP_SHELL_FILES);
      }),
      // Cache de archivos estáticos
      caches.open(STATIC_CACHE_NAME).then((cache) => {
        console.log('Service Worker: Cacheando archivos estáticos');
        return cache.addAll(STATIC_FILES);
      })
    ]).then(() => {
      console.log('Service Worker: Instalación completada');
      // Forzar activación inmediata
      return self.skipWaiting();
    })
  );
});

// Activación del Service Worker
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activando...');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Eliminar caches antiguos
          if (cacheName !== CACHE_NAME && 
              cacheName !== STATIC_CACHE_NAME && 
              cacheName !== DYNAMIC_CACHE_NAME) {
            console.log('Service Worker: Eliminando cache antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => {
      console.log('Service Worker: Activado y tomando control');
      return self.clients.claim();
    })
  );
});

// Interceptar peticiones - Estrategia Cache First para App Shell
self.addEventListener('fetch', (event) => {
  const requestURL = new URL(event.request.url);
  
  // Estrategia para navegación (App Shell)
  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches.match('/').then((response) => {
        return response || fetch(event.request);
      })
    );
    return;
  }
  
  // Estrategia Cache First para recursos del App Shell
  if (APP_SHELL_FILES.some(file => event.request.url.includes(file))) {
    event.respondWith(
      caches.match(event.request).then((response) => {
        if (response) {
          console.log('Service Worker: Sirviendo desde cache:', event.request.url);
          return response;
        }
        
        // Si no está en cache, hacer fetch y cachear
        return fetch(event.request).then((fetchResponse) => {
          const responseClone = fetchResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
          return fetchResponse;
        });
      })
    );
    return;
  }
  
  // Estrategia Stale While Revalidate para contenido dinámico
  if (event.request.url.includes('/api/') || 
      event.request.url.includes('tasks') ||
      event.request.headers.get('accept')?.includes('application/json')) {
    
    event.respondWith(
      caches.open(DYNAMIC_CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          const fetchPromise = fetch(event.request).then((fetchResponse) => {
            // Cachear solo respuestas exitosas
            if (fetchResponse.ok) {
              cache.put(event.request, fetchResponse.clone());
            }
            return fetchResponse;
          }).catch(() => {
            // En caso de error de red, devolver data offline por defecto
            if (event.request.url.includes('tasks')) {
              return new Response(JSON.stringify([]), {
                headers: { 'Content-Type': 'application/json' }
              });
            }
            throw new Error('Network error and no cache available');
          });
          
          // Devolver cache inmediatamente si existe, sino esperar fetch
          return response || fetchPromise;
        });
      })
    );
    return;
  }
  
  // Estrategia Network First para otros recursos
  event.respondWith(
    fetch(event.request).then((response) => {
      // Cachear respuestas exitosas en cache dinámico
      if (response.ok) {
        const responseClone = response.clone();
        caches.open(STATIC_CACHE_NAME).then((cache) => {
          cache.put(event.request, responseClone);
        });
      }
      return response;
    }).catch(() => {
      // Fallback a cache si la red falla
      return caches.match(event.request);
    })
  );
});

// Manejo de mensajes desde la app principal
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CACHE_TASKS') {
    // Cachear datos de tareas específicas
    caches.open(DYNAMIC_CACHE_NAME).then((cache) => {
      const response = new Response(JSON.stringify(event.data.tasks), {
        headers: { 'Content-Type': 'application/json' }
      });
      cache.put('/api/tasks', response);
    });
  }
});

// Notificar actualizaciones disponibles
self.addEventListener('updatefound', () => {
  console.log('Service Worker: Nueva versión disponible');
});