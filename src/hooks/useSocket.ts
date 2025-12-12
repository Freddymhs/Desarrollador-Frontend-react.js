import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { useQueryClient } from "@tanstack/react-query";
import type { Task } from "../types/task";

const SOCKET_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

export const useSocket = () => {
  const socketRef = useRef<Socket | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    socketRef.current = io(SOCKET_URL, {
      transports: ["websocket", "polling"],
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      console.log("Socket conectado:", socket.id);
    });

    socket.on("disconnect", () => {
      console.log("Socket desconectado");
    });

    socket.on("newTask", (task: Task) => {
      queryClient.setQueryData<Task[]>(["tasks"], (old) => {
        if (!old) return [task];
        const exists = old.some((t) => t.id === task.id);
        if (exists) return old;
        return [...old, task];
      });
    });

    socket.on("taskUpdated", ({ id, status }) => {
      queryClient.setQueryData<Task[]>(["tasks"], (old) => {
        if (!old) return old;
        return old.map((task) =>
          task.id === id ? { ...task, status: status as Task["status"] } : task
        );
      });
    });

    socket.on("taskDeleted", ({ id }) => {
      queryClient.setQueryData<Task[]>(["tasks"], (old) => {
        if (!old) return old;
        return old.filter((task) => task.id !== id);
      });
    });

    return () => {
      socket.disconnect();
    };
  }, [queryClient]);

  return socketRef.current;
};
