import { useQuery, useMutation } from "@tanstack/react-query";
import { taskService } from "../services/taskService";
import type { CreateTaskDTO, UpdateTaskDTO } from "../types/task";
import toast from "react-hot-toast";

export const TASKS_QUERY_KEY = ["tasks"];

export const useTasks = () => {
  return useQuery({
    queryKey: TASKS_QUERY_KEY,
    queryFn: taskService.getAll,
    staleTime: 1000 * 60,
  });
};

export const useTask = (id: number) => {
  return useQuery({
    queryKey: [...TASKS_QUERY_KEY, id],
    queryFn: () => taskService.getById(id),
    enabled: !!id,
  });
};

export const useCreateTask = () => {
  return useMutation({
    mutationFn: (data: CreateTaskDTO) => taskService.create(data),
    onSuccess: () => {
      toast.success("Tarea creada exitosamente");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Error al crear tarea");
    },
  });
};

export const useUpdateTaskStatus = () => {
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: UpdateTaskDTO }) =>
      taskService.updateStatus(id, status),
    onSuccess: () => {
      toast.success("Tarea actualizada");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Error al actualizar tarea");
    },
  });
};

export const useDeleteTask = () => {
  return useMutation({
    mutationFn: (id: number) => taskService.delete(id),
    onSuccess: () => {
      toast.success("Tarea eliminada");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Error al eliminar tarea");
    },
  });
};
