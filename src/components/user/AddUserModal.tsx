import { useForm } from "react-hook-form";
import Modal from "../common/Modal";
import Label from "../form/Label";
import Button from "../ui/button/Button";

interface AddUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (user: {
    name: string;
    email: string;
    role: string;
    department: string;
    status: "active" | "inactive" | "pending";
  }) => void;
}

interface UserFormData {
  name: string;
  email: string;
  role: string;
  department: string;
  status: "active" | "inactive" | "pending";
}

export default function AddUserModal({
  isOpen,
  onClose,
  onAdd,
}: AddUserModalProps) {
  const { register, handleSubmit, reset } = useForm<UserFormData>({
    defaultValues: {
      status: "active",
    },
  });

  const onSubmit = (data: UserFormData) => {
    onAdd(data);
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Thêm Người Dùng Mới">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="name">Họ và tên *</Label>
          <input
            type="text"
            id="name"
            placeholder="Nhập họ và tên"
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("name", { required: true })}
          />
        </div>

        <div>
          <Label htmlFor="email">Email *</Label>
          <input
            type="email"
            id="email"
            placeholder="Nhập email"
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("email", { required: true })}
          />
        </div>

        <div>
          <Label htmlFor="role">Vai trò *</Label>
          <select
            id="role"
            className="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("role", { required: true })}
          >
            <option value="">Chọn vai trò</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Developer">Developer</option>
            <option value="Designer">Designer</option>
          </select>
        </div>

        <div>
          <Label htmlFor="department">Phòng ban *</Label>
          <select
            id="department"
            className="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("department", { required: true })}
          >
            <option value="">Chọn phòng ban</option>
            <option value="IT">IT</option>
            <option value="Marketing">Marketing</option>
            <option value="Design">Design</option>
            <option value="Sales">Sales</option>
          </select>
        </div>

        <div>
          <Label htmlFor="status">Trạng thái</Label>
          <select
            id="status"
            className="h-11 w-full appearance-none rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("status")}
          >
            <option value="active">Hoạt động</option>
            <option value="inactive">Không hoạt động</option>
            <option value="pending">Chờ duyệt</option>
          </select>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" color="brand">
            Thêm Người Dùng
          </Button>
          <Button type="button" variant="outline" onClick={handleClose}>
            Hủy
          </Button>
        </div>
      </form>
    </Modal>
  );
}
