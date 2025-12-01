import { useForm } from "react-hook-form";
import Modal from "../common/Modal";
import Label from "../form/Label";
import Button from "../ui/button/Button";

interface AddListModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (title: string, color: string) => void;
}

interface ListFormData {
  title: string;
  color: string;
}

const colorOptions = [
  { value: "purple", label: "Tím", class: "bg-purple-600" },
  { value: "yellow", label: "Vàng", class: "bg-yellow-600" },
  { value: "teal", label: "Xanh lam", class: "bg-teal-600" },
  { value: "gray", label: "Xám", class: "bg-gray-600" },
  { value: "red", label: "Đỏ", class: "bg-red-600" },
  { value: "green", label: "Xanh lá", class: "bg-green-600" },
  { value: "blue", label: "Xanh dương", class: "bg-blue-600" },
  { value: "pink", label: "Hồng", class: "bg-pink-600" },
];

export default function AddListModal({
  isOpen,
  onClose,
  onAdd,
}: AddListModalProps) {
  const { register, handleSubmit, reset, watch } = useForm<ListFormData>({
    defaultValues: {
      color: "purple",
    },
  });

  const selectedColor = watch("color");

  const onSubmit = (data: ListFormData) => {
    onAdd(data.title, data.color);
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Thêm Danh Sách Mới">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="title">Tên danh sách *</Label>
          <input
            type="text"
            id="title"
            placeholder="Nhập tên danh sách"
            className="h-11 w-full rounded-lg border border-gray-300 bg-transparent px-4 py-2.5 text-sm placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90"
            {...register("title", { required: true })}
          />
        </div>

        <div>
          <Label>Màu sắc</Label>
          <div className="grid grid-cols-4 gap-3 mt-2">
            {colorOptions.map((color) => (
              <label
                key={color.value}
                className="flex items-center gap-2 p-2 border border-gray-300 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition"
              >
                <input
                  type="radio"
                  value={color.value}
                  {...register("color")}
                  className="sr-only"
                />
                <div
                  className={`w-4 h-4 rounded-full ${color.class} ${
                    selectedColor === color.value
                      ? "ring-2 ring-brand-500 ring-offset-2 dark:ring-offset-gray-900"
                      : ""
                  }`}
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  {color.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <Button type="submit" color="brand">
            Thêm Danh Sách
          </Button>
          <Button type="button" variant="outline" onClick={handleClose}>
            Hủy
          </Button>
        </div>
      </form>
    </Modal>
  );
}
