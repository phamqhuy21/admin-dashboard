import { useState } from "react";
import PageBreadCrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";
import Filter, { FilterField } from "../components/common/Filter";
import Table, { Column } from "../components/common/Table";
import Badge from "../components/ui/badge/Badge";
import Button from "../components/ui/button/Button";
import AddUserModal from "../components/user/AddUserModal";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive" | "pending";
  department: string;
  joinDate: string;
  avatar: string;
}

// Mock data
const mockUsers: User[] = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    role: "Admin",
    status: "active",
    department: "IT",
    joinDate: "2023-01-15",
    avatar: "/images/user/user-17.jpg",
  },
  {
    id: 2,
    name: "Trần Thị B",
    email: "tranthib@example.com",
    role: "Manager",
    status: "active",
    department: "Marketing",
    joinDate: "2023-02-20",
    avatar: "/images/user/user-18.jpg",
  },
  {
    id: 3,
    name: "Lê Văn C",
    email: "levanc@example.com",
    role: "Developer",
    status: "pending",
    department: "IT",
    joinDate: "2023-03-10",
    avatar: "/images/user/user-20.jpg",
  },
  {
    id: 4,
    name: "Phạm Thị D",
    email: "phamthid@example.com",
    role: "Designer",
    status: "active",
    department: "Design",
    joinDate: "2023-04-05",
    avatar: "/images/user/user-21.jpg",
  },
  {
    id: 5,
    name: "Hoàng Văn E",
    email: "hoangvane@example.com",
    role: "Developer",
    status: "inactive",
    department: "IT",
    joinDate: "2023-05-12",
    avatar: "/images/user/user-17.jpg",
  },
  {
    id: 6,
    name: "Đặng Thị F",
    email: "dangthif@example.com",
    role: "Manager",
    status: "active",
    department: "Sales",
    joinDate: "2023-06-18",
    avatar: "/images/user/user-18.jpg",
  },
  {
    id: 7,
    name: "Vũ Văn G",
    email: "vuvang@example.com",
    role: "Developer",
    status: "active",
    department: "IT",
    joinDate: "2023-07-22",
    avatar: "/images/user/user-20.jpg",
  },
  {
    id: 8,
    name: "Bùi Thị H",
    email: "buithih@example.com",
    role: "Designer",
    status: "pending",
    department: "Design",
    joinDate: "2023-08-30",
    avatar: "/images/user/user-21.jpg",
  },
];

export default function UserManagement() {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [filteredData, setFilteredData] = useState<User[]>(mockUsers);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 5,
    total: mockUsers.length,
  });
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);

  // Filter fields configuration
  const filterFields: FilterField[] = [
    {
      name: "name",
      label: "Tên người dùng",
      type: "text",
      placeholder: "Nhập tên người dùng",
      isDefault: true, // This field will always show
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "Nhập email",
      isDefault: false, // This will be in advanced filters
    },
    {
      name: "role",
      label: "Vai trò",
      type: "select",
      placeholder: "Chọn vai trò",
      isDefault: false,
      options: [
        { value: "", label: "Tất cả" },
        { value: "Admin", label: "Admin" },
        { value: "Manager", label: "Manager" },
        { value: "Developer", label: "Developer" },
        { value: "Designer", label: "Designer" },
      ],
    },
    {
      name: "status",
      label: "Trạng thái",
      type: "select",
      placeholder: "Chọn trạng thái",
      isDefault: false,
      options: [
        { value: "", label: "Tất cả" },
        { value: "active", label: "Hoạt động" },
        { value: "inactive", label: "Không hoạt động" },
        { value: "pending", label: "Chờ duyệt" },
      ],
    },
    {
      name: "department",
      label: "Phòng ban",
      type: "select",
      placeholder: "Chọn phòng ban",
      isDefault: false,
      options: [
        { value: "", label: "Tất cả" },
        { value: "IT", label: "IT" },
        { value: "Marketing", label: "Marketing" },
        { value: "Design", label: "Design" },
        { value: "Sales", label: "Sales" },
      ],
    },
  ];

  // Table columns configuration
  const columns: Column<User>[] = [
    {
      key: "name",
      title: "Người dùng",
      width: "250px",
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 overflow-hidden rounded-full">
            <img
              width={40}
              height={40}
              src={record.avatar}
              alt={record.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
              {record.name}
            </span>
            <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
              {record.email}
            </span>
          </div>
        </div>
      ),
    },
    {
      key: "role",
      title: "Vai trò",
      render: (value) => (
        <span className="text-gray-800 dark:text-white/90">{value}</span>
      ),
    },
    {
      key: "department",
      title: "Phòng ban",
      render: (value) => (
        <span className="text-gray-800 dark:text-white/90">{value}</span>
      ),
    },
    {
      key: "status",
      title: "Trạng thái",
      align: "center",
      render: (value: string) => {
        const statusConfig = {
          active: { label: "Hoạt động", color: "success" as const },
          inactive: { label: "Không hoạt động", color: "error" as const },
          pending: { label: "Chờ duyệt", color: "warning" as const },
        };
        const config = statusConfig[value as keyof typeof statusConfig];
        return (
          <Badge size="sm" color={config.color}>
            {config.label}
          </Badge>
        );
      },
    },
    {
      key: "joinDate",
      title: "Ngày tham gia",
      render: (value) => (
        <span className="text-gray-800 dark:text-white/90">
          {new Date(value).toLocaleDateString("vi-VN")}
        </span>
      ),
    },
    {
      key: "actions",
      title: "Thao tác",
      align: "center",
      render: (_, record) => (
        <div className="flex items-center justify-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleEdit(record.id)}
          >
            Sửa
          </Button>
          <Button
            size="sm"
            color="error"
            onClick={() => handleDelete(record.id)}
          >
            Xóa
          </Button>
        </div>
      ),
    },
  ];

  // Filter handler
  const handleFilter = (filterData: Record<string, any>) => {
    let filtered = [...users];

    if (filterData.name) {
      filtered = filtered.filter((user) =>
        user.name.toLowerCase().includes(filterData.name.toLowerCase())
      );
    }

    if (filterData.email) {
      filtered = filtered.filter((user) =>
        user.email.toLowerCase().includes(filterData.email.toLowerCase())
      );
    }

    if (filterData.role) {
      filtered = filtered.filter((user) => user.role === filterData.role);
    }

    if (filterData.status) {
      filtered = filtered.filter((user) => user.status === filterData.status);
    }

    if (filterData.department) {
      filtered = filtered.filter(
        (user) => user.department === filterData.department
      );
    }

    setFilteredData(filtered);
    setPagination({
      ...pagination,
      current: 1,
      total: filtered.length,
    });
  };

  // Reset filter handler
  const handleReset = () => {
    setFilteredData(users);
    setPagination({
      current: 1,
      pageSize: 5,
      total: users.length,
    });
  };

  // Pagination handler
  const handlePaginationChange = (page: number, pageSize: number) => {
    setPagination({
      ...pagination,
      current: page,
      pageSize,
    });
  };

  // Add user handler
  const handleAddUser = (userData: {
    name: string;
    email: string;
    role: string;
    department: string;
    status: "active" | "inactive" | "pending";
  }) => {
    const newUser: User = {
      id: users.length + 1,
      ...userData,
      joinDate: new Date().toISOString().split("T")[0],
      avatar: "/images/user/user-17.jpg",
    };
    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    setFilteredData(updatedUsers);
    setPagination({
      ...pagination,
      total: updatedUsers.length,
    });
  };

  // Action handlers
  const handleEdit = (id: number) => {
    console.log("Edit user:", id);
    // Implement edit logic here
  };

  const handleDelete = (id: number) => {
    console.log("Delete user:", id);
    // Implement delete logic here
  };

  // Get paginated data
  const paginatedData = filteredData.slice(
    (pagination.current - 1) * pagination.pageSize,
    pagination.current * pagination.pageSize
  );

  return (
    <>
      <PageMeta
        title="Quản lý người dùng | TailAdmin"
        description="Trang quản lý người dùng"
      />

      <div className="flex items-center justify-between mb-6">
        <PageBreadCrumb pageTitle="Quản lý người dùng" />
        <Button
          color="brand"
          onClick={() => setIsAddUserModalOpen(true)}
          startIcon={
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          }
        >
          Thêm Người Dùng
        </Button>
      </div>

      <div className="space-y-6">
        {/* Filter Section */}
        <Filter
          fields={filterFields}
          onFilter={handleFilter}
          onReset={handleReset}
        />

        {/* Table Section */}
        <Table
          columns={columns}
          data={paginatedData}
          rowKey="id"
          pagination={{
            ...pagination,
            onChange: handlePaginationChange,
          }}
        />
      </div>

      {/* Add User Modal */}
      <AddUserModal
        isOpen={isAddUserModalOpen}
        onClose={() => setIsAddUserModalOpen(false)}
        onAdd={handleAddUser}
      />
    </>
  );
}
