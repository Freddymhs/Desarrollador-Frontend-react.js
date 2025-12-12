import { useSocket } from "../hooks/useSocket";
import { useUIStore } from "../stores/useUIStore";
import { TaskList, TaskForm, TaskFilters } from "../components/tasks";
import { Button } from "../components/ui";

export const HomePage = () => {
  useSocket();
  const openModal = useUIStore((state) => state.openCreateModal);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Gestor de Tareas
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Organiza tus tareas de forma eficiente
              </p>
            </div>
            <Button onClick={openModal}>
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Nueva Tarea
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <TaskFilters />
        </div>
        <TaskList />
      </main>

      <TaskForm />

      <footer className="border-t border-gray-200 bg-white mt-auto">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <p className="text-center text-sm text-gray-500">
            Conectado en tiempo real con WebSockets
          </p>
        </div>
      </footer>
    </div>
  );
};
