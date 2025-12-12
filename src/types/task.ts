export type TaskStatus = "pendiente" | "completada";

export interface Task {
  id: number;
  titulo: string;
  descripcion?: string;
  status: TaskStatus;
  fechaCreacion?: string;
  fechaActualizacion?: string;
}

export interface CreateTaskDTO {
  titulo: string;
  descripcion?: string;
}

export interface UpdateTaskDTO {
  status: TaskStatus;
}

export interface ApiError {
  error: string;
  statusCode: number;
}
