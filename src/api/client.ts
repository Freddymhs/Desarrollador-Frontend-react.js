import axios, { AxiosError } from "axios";
import type { ApiError } from "../types/task";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    const message = error.response?.data?.error || error.message || "Error desconocido";
    return Promise.reject(new Error(message));
  }
);

export { API_BASE_URL };
