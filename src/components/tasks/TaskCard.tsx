import { useState } from "react";
import type { Task } from "../../types/task";
import { useUpdateTaskStatus, useDeleteTask } from "../../hooks/useTasks";
import { Button } from "../ui";

interface TaskCardProps {
  task: Task;
}

export const TaskCard = ({ task }: TaskCardProps) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const updateStatus = useUpdateTaskStatus();
  const deleteTask = useDeleteTask();

  const handleToggleStatus = () => {
    const newStatus = task.status === "pendiente" ? "completada" : "pendiente";
    updateStatus.mutate({ id: task.id, status: { status: newStatus } });
  };

  const handleDelete = async () => {
    if (!confirm("¿Estás seguro de eliminar esta tarea?")) return;
    setIsDeleting(true);
    deleteTask.mutate(task.id, {
      onSettled: () => setIsDeleting(false),
    });
  };

  const isCompleted = task.status === "completada";

  return (
    <div
      className={`
        bg-white rounded-xl shadow-sm border p-5 transition-all duration-200
        hover:shadow-md
        ${isCompleted ? "border-green-200 bg-green-50/50" : "border-gray-200"}
      `}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <button
              onClick={handleToggleStatus}
              disabled={updateStatus.isPending}
              className={`
                w-6 h-6 rounded-full border-2 flex items-center justify-center
                transition-colors duration-200
                ${isCompleted
                  ? "bg-green-500 border-green-500 text-white"
                  : "border-gray-300 hover:border-blue-500"
                }
              `}
              aria-label={isCompleted ? "Marcar como pendiente" : "Marcar como completada"}
            >
              {isCompleted && (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
            <h3
              className={`
                text-lg font-medium truncate
                ${isCompleted ? "text-gray-500 line-through" : "text-gray-900"}
              `}
            >
              {task.titulo}
            </h3>
          </div>
          {task.descripcion && (
            <p className={`text-sm ml-9 ${isCompleted ? "text-gray-400" : "text-gray-600"}`}>
              {task.descripcion}
            </p>
          )}
          <div className="flex items-center gap-4 mt-3 ml-9">
            <span
              className={`
                inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                ${isCompleted
                  ? "bg-green-100 text-green-800"
                  : "bg-yellow-100 text-yellow-800"
                }
              `}
            >
              {task.status}
            </span>
            {task.fechaCreacion && (
              <span className="text-xs text-gray-400">
                {new Date(task.fechaCreacion).toLocaleDateString("es-ES", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            )}
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleDelete}
          isLoading={isDeleting}
          className="text-red-500 hover:text-red-700 hover:bg-red-50"
          aria-label="Eliminar tarea"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </Button>
      </div>
    </div>
  );
};
