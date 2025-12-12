import { apiClient } from "../api/client";
import type { Task, CreateTaskDTO, UpdateTaskDTO } from "../types/task";

export const taskService = {
  getAll: async (): Promise<Task[]> => {
    const { data } = await apiClient.get<Task[]>("/tasks");
    return data;
  },

  getById: async (id: number): Promise<Task> => {
    const { data } = await apiClient.get<Task>(`/tasks/${id}`);
    return data;
  },

  create: async (task: CreateTaskDTO): Promise<Task> => {
    const { data } = await apiClient.post<Task>("/tasks", task);
    return data;
  },

  updateStatus: async (id: number, payload: UpdateTaskDTO): Promise<Task> => {
    const { data } = await apiClient.put<Task>(`/tasks/${id}`, payload);
    return data;
  },

  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },
};
