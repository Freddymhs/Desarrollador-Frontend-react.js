import { describe, it, expect, beforeEach } from "vitest";
import { useUIStore } from "./useUIStore";

describe("useUIStore", () => {
  beforeEach(() => {
    useUIStore.setState({
      isCreateModalOpen: false,
      selectedTaskId: null,
      filter: "all",
    });
  });

  it("opens create modal", () => {
    const { openCreateModal } = useUIStore.getState();
    openCreateModal();
    expect(useUIStore.getState().isCreateModalOpen).toBe(true);
  });

  it("closes create modal", () => {
    useUIStore.setState({ isCreateModalOpen: true });
    const { closeCreateModal } = useUIStore.getState();
    closeCreateModal();
    expect(useUIStore.getState().isCreateModalOpen).toBe(false);
  });

  it("sets selected task", () => {
    const { setSelectedTask } = useUIStore.getState();
    setSelectedTask(5);
    expect(useUIStore.getState().selectedTaskId).toBe(5);
  });

  it("clears selected task", () => {
    useUIStore.setState({ selectedTaskId: 10 });
    const { setSelectedTask } = useUIStore.getState();
    setSelectedTask(null);
    expect(useUIStore.getState().selectedTaskId).toBeNull();
  });

  it("sets filter", () => {
    const { setFilter } = useUIStore.getState();
    setFilter("completada");
    expect(useUIStore.getState().filter).toBe("completada");
  });

  it("defaults to 'all' filter", () => {
    expect(useUIStore.getState().filter).toBe("all");
  });
});
