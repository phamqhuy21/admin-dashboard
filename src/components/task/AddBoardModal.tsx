import { useForm } from "react-hook-form";
import Modal from "../common/Modal";
import Label from "../form/Label";
import Button from "../ui/button/Button";

interface AddBoardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (name: string, description: string) => void;
}

interface BoardFormData {
  name: string;
  description: string;
}

export default function AddBoardModal({
  isOpen,
  onClose,
  onAdd,
}: AddBoardModalProps) {
  const { register, handleSubmit, reset } = useForm<BoardFormData>();

  const onSubmit = (data: BoardFormData) => {
    onAdd(data.name, data.description);
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Tạo Board Mới">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="name">Tên Board *</Label>
          <input
            type="text"
            id="name"
            placeholder="Nhập tên board"
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("name", { required: true })}
          />
        </div>

        <div>
          <Label htmlFor="description">Mô tả</Label>
          <textarea
            id="description"
            rows={3}
            placeholder="Nhập mô tả board"
            className="w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("description")}
          />
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" color="brand">
            Tạo Board
          </Button>
          <Button type="button" variant="outline" onClick={handleClose}>
            Hủy
          </Button>
        </div>
      </form>
    </Modal>
  );
}
