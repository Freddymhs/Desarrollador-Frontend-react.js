# Gestor de Tareas - Frontend React

Aplicación frontend moderna construida con React 19, TypeScript y Vite para gestión de tareas en tiempo real.

## Stack Tecnológico

- **React 19** + **TypeScript** - Framework y tipado
- **Vite** - Build tool y dev server
- **TanStack Query** - Data fetching y cache
- **Zustand** - Estado global
- **Socket.IO Client** - WebSockets tiempo real
- **Tailwind CSS 4** - Estilos utility-first
- **React Hook Form** + **Zod** - Formularios y validación
- **Vitest** + **Testing Library** - Testing

## Instalación y Ejecución

### Requisitos

- Node.js 18+
- Backend corriendo en `http://localhost:3000`

### Configuración

```bash
# Clonar e instalar
npm install

# Crear archivo de entorno
cp .env.example .env
```

### .env requerido

```env
VITE_API_URL=http://localhost:3000
```

### Comandos

```bash
# Desarrollo
npm run dev

# Build producción
npm run build

# Preview build
npm run preview

# Tests
npm test              # Watch mode
npm run test:run      # Single run
npm run test:coverage # Con coverage

# Lint
npm run lint
```

## Arquitectura del Proyecto

```
src/
├── api/                # Cliente HTTP (axios)
├── components/
│   ├── ui/            # Componentes base (Button, Input, Modal)
│   └── tasks/         # Componentes de tareas
├── hooks/             # Custom hooks (useTasks, useSocket)
├── pages/             # Páginas/vistas
├── services/          # Servicios de API
├── stores/            # Zustand stores
├── test/              # Configuración de tests
├── types/             # Tipos TypeScript
└── utils/             # Utilidades
```

## Patrones Implementados

### **Data Fetching con React Query**

- Cache automático
- Revalidación inteligente
- Estados de loading/error

### **Estado Global con Zustand**

- Store minimalista
- Sin boilerplate
- Devtools integrado

### **Sincronización en Tiempo Real**

- Socket.IO para WebSockets
- Actualización automática de cache
- Eventos: `newTask`, `taskUpdated`, `taskDeleted`

### **Formularios con React Hook Form + Zod**

- Validación en tiempo real
- Esquemas tipados
- Performance optimizada

### **Componentes UI Reutilizables**

- Button con variantes y estados
- Input con validación
- Modal accesible

## Características

- **TypeScript estricto** - Tipado completo
- **Arquitectura escalable** - Separación de responsabilidades
- **Testing completo** - Unit tests con Vitest
- **Tiempo real** - WebSockets con Socket.IO
- **UX moderna** - Tailwind CSS + transiciones
- **Accesibilidad** - ARIA labels, keyboard navigation
- **Path aliases** - Imports limpios (@components, @hooks, etc.)

## Conexión con Backend

Esta aplicación se conecta con el backend Node.js:

- **API REST**: CRUD de tareas
- **WebSockets**: Sincronización en tiempo real

Para ejecutar ambos proyectos:

```bash
# Terminal 1 - Backend
cd ../Desarrollador-Backend-Node.js
npm run dev

# Terminal 2 - Frontend
cd ../Desarrollador-Frontend-react.js
npm run dev
```

## Scripts de Test

```bash
npm test              # Ejecuta tests en watch mode
npm run test:run      # Ejecuta tests una vez
npm run test:coverage # Genera reporte de cobertura
```

---

**Aplicación frontend profesional con arquitectura moderna, testing robusto y sincronización en tiempo real.**
