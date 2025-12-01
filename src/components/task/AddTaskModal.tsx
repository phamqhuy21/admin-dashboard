import { useForm } from "react-hook-form";
import Modal from "../common/Modal";
import Label from "../form/Label";
import Button from "../ui/button/Button";
import { Task } from "../../pages/TaskManagement";

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (task: Omit<Task, "id">) => void;
  columnId: string;
}

interface TaskFormData {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  assignee: string;
  dueDate: string;
}

export default function AddTaskModal({
  isOpen,
  onClose,
  onAdd,
}: AddTaskModalProps) {
  const { register, handleSubmit, reset } = useForm<TaskFormData>();

  const onSubmit = (data: TaskFormData) => {
    onAdd({
      title: data.title,
      description: data.description || undefined,
      priority: data.priority || undefined,
      assignee: data.assignee || undefined,
      dueDate: data.dueDate || undefined,
      comments: 0,
      attachments: 0,
    });
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Thêm Task Mới">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="title">Tiêu đề *</Label>
          <input
            type="text"
            id="title"
            placeholder="Nhập tiêu đề task"
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("title", { required: true })}
          />
        </div>

        <div>
          <Label htmlFor="description">Mô tả</Label>
          <textarea
            id="description"
            rows={3}
            placeholder="Nhập mô tả task"
            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("description")}
          />
        </div>

        <div>
          <Label htmlFor="priority">Độ ưu tiên</Label>
          <select
            id="priority"
            className="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("priority")}
          >
            <option value="">Chọn độ ưu tiên</option>
            <option value="low">Thấp</option>
            <option value="medium">Trung bình</option>
            <option value="high">Cao</option>
          </select>
        </div>

        <div>
          <Label htmlFor="assignee">Người thực hiện</Label>
          <input
            type="text"
            id="assignee"
            placeholder="Nhập tên người thực hiện"
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("assignee")}
          />
        </div>

        <div>
          <Label htmlFor="dueDate">Ngày hết hạn</Label>
          <input
            type="date"
            id="dueDate"
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("dueDate")}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" color="brand">
            Thêm Task
          </Button>
          <Button type="button" variant="outline" onClick={handleClose}>
            Hủy
          </Button>
        </div>
      </form>
    </Modal>
  );
}
