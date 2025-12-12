import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateTask } from "../../hooks/useTasks";
import { useUIStore } from "../../stores/useUIStore";
import { Button, Input, Modal } from "../ui";

const taskSchema = z.object({
  titulo: z
    .string()
    .min(1, "El título es requerido")
    .max(100, "Máximo 100 caracteres"),
  descripcion: z
    .string()
    .max(500, "Máximo 500 caracteres")
    .optional(),
});

type TaskFormData = z.infer<typeof taskSchema>;

export const TaskForm = () => {
  const isOpen = useUIStore((state) => state.isCreateModalOpen);
  const closeModal = useUIStore((state) => state.closeCreateModal);
  const createTask = useCreateTask();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      titulo: "",
      descripcion: "",
    },
  });

  const onSubmit = (data: TaskFormData) => {
    createTask.mutate(data, {
      onSuccess: () => {
        reset();
        closeModal();
      },
    });
  };

  const handleClose = () => {
    reset();
    closeModal();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Nueva Tarea">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input
          label="Título"
          placeholder="¿Qué necesitas hacer?"
          error={errors.titulo?.message}
          {...register("titulo")}
        />
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Descripción (opcional)
          </label>
          <textarea
            placeholder="Agrega más detalles..."
            rows={3}
            className={`
              w-full px-4 py-2 border rounded-lg resize-none
              transition-colors duration-200
              focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
              ${errors.descripcion ? "border-red-500" : "border-gray-300"}
            `}
            {...register("descripcion")}
          />
          {errors.descripcion && (
            <p className="mt-1 text-sm text-red-600">{errors.descripcion.message}</p>
          )}
        </div>
        <div className="flex gap-3 pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={handleClose}
            className="flex-1"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            isLoading={createTask.isPending}
            className="flex-1"
          >
            Crear Tarea
          </Button>
        </div>
      </form>
    </Modal>
  );
};
