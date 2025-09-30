# TaskFlow - PWA de Gestión de Tareas

Una aplicación web progresiva (PWA) moderna para la gestión eficiente de tareas con funcionalidad completa offline y diseño responsive.

## 🚀 Características Principales

### App Shell
- **Encabezado responsive** con indicador de conectividad en tiempo real
- **Sidebar navegable** con menú principal y categorías de tareas
- **Área de contenido dinámico** para visualización de tareas y estadísticas
- **Pie de página informativo** con estado PWA y enlaces útiles

### Funcionalidad PWA
- **Service Worker implementado** para cache estratégico del App Shell
- **Funcionamiento offline completo** con persistencia local de datos
- **Instalación nativa** en dispositivos móviles y escritorio
- **Actualizaciones automáticas** del service worker

### Gestión de Tareas
- **CRUD completo** de tareas con persistencia local
- **Categorización** por tipo (Trabajo, Personal, Estudios, Hogar)
- **Sistema de prioridades** (Alta, Media, Baja)
- **Fechas de vencimiento** con indicadores de tareas vencidas
- **Filtrado avanzado** por categoría, prioridad, estado y búsqueda de texto

### Diseño y UX
- **Diseño responsive** optimizado para móvil, tablet y desktop
- **Tema moderno** con sistema de colores consistente
- **Micro-interacciones** y animaciones sutiles
- **Accesibilidad** con navegación por teclado y ARIA labels

## 🛠️ Tecnologías Utilizadas

- **React 18** con TypeScript para el frontend
- **Tailwind CSS** para estilos y diseño responsive
- **Lucide React** para iconografía consistente
- **Vite** como herramienta de desarrollo y build
- **Service Workers** para cache y funcionalidad offline
- **Web App Manifest** para instalación PWA

## 📋 Arquitectura del Proyecto

```
src/
├── components/
│   ├── Layout/           # Componentes del App Shell
│   │   ├── AppShell.tsx  # Container principal
│   │   ├── Header.tsx    # Barra superior con navegación
│   │   ├── Sidebar.tsx   # Menú lateral responsive
│   │   └── Footer.tsx    # Pie de página con info PWA
│   ├── Tasks/            # Componentes de gestión de tareas
│   │   ├── TaskList.tsx  # Lista principal de tareas
│   │   ├── TaskItem.tsx  # Item individual de tarea
│   │   ├── TaskStats.tsx # Dashboard de estadísticas
│   │   └── TaskFilters.tsx # Sistema de filtros
│   └── PWA/              # Componentes específicos PWA
│       ├── InstallPrompt.tsx    # Prompt de instalación
│       └── ConnectionStatus.tsx # Estado de conectividad
├── hooks/
│   └── useTasks.ts       # Hook personalizado para lógica de tareas
├── types/
│   └── Task.ts           # Interfaces y tipos TypeScript
└── App.tsx               # Componente raíz de la aplicación

public/
├── manifest.json         # Manifiesto PWA con configuración
└── sw.js                 # Service Worker con estrategias de cache
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18 o superior
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio** (si aplica)
   ```bash
   git clone [url-del-repositorio]
   cd taskflow-pwa
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Acceder a la aplicación**
   - Abre tu navegador en `http://localhost:5173`
   - La PWA se registrará automáticamente

### Comandos disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Linting del código
```

## 🔧 Configuración PWA

### Service Worker
El Service Worker implementa tres estrategias de cache:

1. **Cache First** para el App Shell (HTML, CSS, JS principales)
2. **Stale While Revalidate** para contenido dinámico (tareas)
3. **Network First** para recursos estáticos adicionales

### Manifest.json
Configurado con:
- Iconos en múltiples tamaños (48px, 96px, 192px, 512px)
- Modo display: `standalone`
- Colores de tema personalizados
- Orientación preferida: `portrait-primary`

## 🧪 Cómo Probar Funcionamiento Offline

### Método 1: DevTools (Recomendado)
1. Abre las Chrome DevTools (F12)
2. Ve a la pestaña **Application**
3. En el panel izquierdo, selecciona **Service Workers**
4. Verifica que el SW esté registrado y activo
5. Marca la casilla **Offline** para simular desconexión
6. Recarga la página - debería funcionar normalmente
7. Crea, edita o elimina tareas - se guardarán localmente

### Método 2: Network Tab
1. Abre DevTools → pestaña **Network**
2. Selecciona **Offline** en el dropdown de throttling
3. Recarga la página para verificar funcionamiento

### Método 3: Desconexión Real
1. Desconecta tu WiFi/Ethernet
2. La aplicación mostrará el indicador "Sin conexión"
3. Todas las funciones seguirán operativas
4. Los datos se persistirán localmente

### Funcionalidades Offline Verificables:
- ✅ Carga inicial del App Shell
- ✅ Navegación entre secciones
- ✅ Crear nuevas tareas
- ✅ Marcar tareas como completadas
- ✅ Editar títulos de tareas existentes
- ✅ Eliminar tareas
- ✅ Aplicar filtros y búsquedas
- ✅ Ver estadísticas actualizadas
- ✅ Persistencia de datos entre sesiones

## 📊 Características de los Datos

### Datos de Ejemplo Incluidos:
La aplicación viene con 4 tareas de ejemplo distribuidas en diferentes categorías:

- **Trabajo**: Informe mensual (Prioridad Alta)
- **Personal**: Comprar víveres (Completada)
- **Estudios**: React Hooks (Prioridad Media)
- **Hogar**: Reparar grifo (Prioridad Baja)

### Persistencia:
- **localStorage** para almacenamiento local persistente
- **Service Worker cache** para sincronización de datos
- **Sincronización automática** cuando se recupera la conectividad

## 🎨 Sistema de Diseño

### Colores Principales:
- **Primario**: Azul `#2563EB` (acciones principales)
- **Éxito**: Verde `#10B981` (tareas completadas)
- **Advertencia**: Naranja `#F59E0B` (tareas por vencer)
- **Error**: Rojo `#DC2626` (tareas vencidas/eliminación)
- **Grises**: Escala completa para textos y fondos

### Responsividad:
- **Móvil**: < 768px (sidebar colapsable)
- **Tablet**: 768px - 1024px (layout híbrido)
- **Desktop**: > 1024px (sidebar fijo)

### Tipografía:
- **Fuente**: Inter (Google Fonts)
- **Pesos**: 300, 400, 500, 600, 700
- **Espaciado**: Sistema base 8px

## 🔐 Mejores Prácticas Implementadas

### Rendimiento:
- Code splitting automático con Vite
- Lazy loading de componentes no críticos
- Optimización de imágenes (SVG icons)
- Cache estratégico del Service Worker

### Seguridad:
- Sanitización de inputs
- Validación de datos en TypeScript
- Content Security Policy headers preparadas

### Accesibilidad:
- Etiquetas ARIA apropiadas
- Navegación por teclado
- Contraste de colores WCAG AA
- Focus indicators visibles

## 🚀 Próximas Características (Roadmap)

- [ ] Sincronización con servidor/API
- [ ] Notificaciones push
- [ ] Colaboración en tareas
- [ ] Temas personalizables
- [ ] Exportar/importar datos
- [ ] Integración con calendarios
- [ ] Recordatorios automáticos

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para cambios importantes:

1. Fork del proyecto
2. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit de tus cambios (`git commit -m 'Add AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abrir un Pull Request

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Si encuentras algún problema o tienes sugerencias:

- Abre un issue en el repositorio
- Contacta al equipo de desarrollo
- Consulta la documentación técnica adicional

---

**TaskFlow v1.0.0** - Desarrollado con ❤️ para mejorar la productividad