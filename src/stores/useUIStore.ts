import { create } from "zustand";

interface UIState {
  isCreateModalOpen: boolean;
  selectedTaskId: number | null;
  filter: "all" | "pendiente" | "completada";
  openCreateModal: () => void;
  closeCreateModal: () => void;
  setSelectedTask: (id: number | null) => void;
  setFilter: (filter: "all" | "pendiente" | "completada") => void;
}

export const useUIStore = create<UIState>((set) => ({
  isCreateModalOpen: false,
  selectedTaskId: null,
  filter: "all",

  openCreateModal: () => set({ isCreateModalOpen: true }),
  closeCreateModal: () => set({ isCreateModalOpen: false }),
  setSelectedTask: (id) => set({ selectedTaskId: id }),
  setFilter: (filter) => set({ filter }),
}));
