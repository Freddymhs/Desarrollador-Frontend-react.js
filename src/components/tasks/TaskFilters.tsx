import { useUIStore } from "../../stores/useUIStore";
import { useTasks } from "../../hooks/useTasks";

type FilterOption = "all" | "pendiente" | "completada";

const filterOptions: { value: FilterOption; label: string }[] = [
  { value: "all", label: "Todas" },
  { value: "pendiente", label: "Pendientes" },
  { value: "completada", label: "Completadas" },
];

export const TaskFilters = () => {
  const filter = useUIStore((state) => state.filter);
  const setFilter = useUIStore((state) => state.setFilter);
  const { data: tasks } = useTasks();

  const getCount = (filterValue: FilterOption): number => {
    if (!tasks) return 0;
    if (filterValue === "all") return tasks.length;
    return tasks.filter((t) => t.status === filterValue).length;
  };

  return (
    <div className="flex gap-2 flex-wrap">
      {filterOptions.map((option) => {
        const count = getCount(option.value);
        const isActive = filter === option.value;

        return (
          <button
            key={option.value}
            onClick={() => setFilter(option.value)}
            className={`
              inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
              transition-colors duration-200
              ${isActive
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }
            `}
          >
            {option.label}
            <span
              className={`
                inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs
                ${isActive
                  ? "bg-blue-500 text-white"
                  : "bg-gray-200 text-gray-600"
                }
              `}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
};
