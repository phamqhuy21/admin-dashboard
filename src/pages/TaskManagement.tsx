import { useState } from "react";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";
import PageBreadCrumb from "../components/common/PageBreadCrumb";
import PageMeta from "../components/common/PageMeta";
import TaskColumn from "../components/task/TaskColumn";
import TaskCard from "../components/task/TaskCard";
import AddTaskModal from "../components/task/AddTaskModal";
import AddListModal from "../components/task/AddListModal";
import AddBoardModal from "../components/task/AddBoardModal";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority?: "low" | "medium" | "high";
  assignee?: string;
  dueDate?: string;
  attachments?: number;
  comments?: number;
  checklist?: {
    completed: number;
    total: number;
  };
}

export interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

export interface Board {
  id: string;
  name: string;
  description: string;
}

const initialBoards: Board[] = [
  {
    id: "board-1",
    name: "My Trello board",
    description: "Project management board",
  },
];

const initialColumns: Column[] = [
  {
    id: "col-1",
    title: "Hướng dẫn cho người mới dùng Trello",
    color: "purple",
    tasks: [
      {
        id: "task-1",
        title: "New to Trello? Start here",
        description: "Video tutorial",
      },
      {
        id: "task-2",
        title: "Loom",
        description: "Getting started guide",
      },
      {
        id: "task-3",
        title: "Tìm hiểu thông tin cơ bản về Trello",
        checklist: { completed: 1, total: 7 },
      },
      {
        id: "task-4",
        title: "Tải xuống ứng dụng di động",
        checklist: { completed: 0, total: 3 },
      },
    ],
  },
  {
    id: "col-2",
    title: "Hôm nay",
    color: "yellow",
    tasks: [],
  },
  {
    id: "col-3",
    title: "Tuần này",
    color: "teal",
    tasks: [],
  },
  {
    id: "col-4",
    title: "Sau này",
    color: "gray",
    tasks: [
      {
        id: "task-5",
        title: "Nắm bắt từ email, Slack và Teams",
        attachments: 1,
        checklist: { completed: 0, total: 6 },
      },
    ],
  },
];

export default function TaskManagement() {
  const [boards, setBoards] = useState<Board[]>(initialBoards);
  const [selectedBoardId, setSelectedBoardId] = useState<string>(
    initialBoards[0].id
  );
  const [columns, setColumns] = useState<Column[]>(initialColumns);
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [isAddTaskModalOpen, setIsAddTaskModalOpen] = useState(false);
  const [isAddListModalOpen, setIsAddListModalOpen] = useState(false);
  const [isAddBoardModalOpen, setIsAddBoardModalOpen] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState<string>("");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const task = findTask(active.id as string);
    setActiveTask(task);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over) {
      setActiveTask(null);
      return;
    }

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find source and destination columns
    const activeColumn = findColumnByTaskId(activeId);
    const overColumn = findColumnByTaskOrColumnId(overId);

    if (!activeColumn || !overColumn) {
      setActiveTask(null);
      return;
    }

    if (activeColumn.id !== overColumn.id) {
      // Move task to different column
      moveTaskBetweenColumns(activeColumn.id, overColumn.id, activeId, overId);
    } else {
      // Reorder within same column
      reorderTasksInColumn(activeColumn.id, activeId, overId);
    }

    setActiveTask(null);
  };

  const findTask = (taskId: string): Task | null => {
    for (const column of columns) {
      const task = column.tasks.find((t) => t.id === taskId);
      if (task) return task;
    }
    return null;
  };

  const findColumnByTaskId = (taskId: string): Column | undefined => {
    return columns.find((col) => col.tasks.some((task) => task.id === taskId));
  };

  const findColumnByTaskOrColumnId = (id: string): Column | undefined => {
    // First try to find by column id
    let column = columns.find((col) => col.id === id);
    if (column) return column;

    // Then try to find by task id
    return columns.find((col) => col.tasks.some((task) => task.id === id));
  };

  const moveTaskBetweenColumns = (
    sourceColId: string,
    destColId: string,
    taskId: string,
    overId: string
  ) => {
    setColumns((prevColumns) => {
      const newColumns = prevColumns.map((col) => ({
        ...col,
        tasks: [...col.tasks],
      }));

      const sourceCol = newColumns.find((col) => col.id === sourceColId);
      const destCol = newColumns.find((col) => col.id === destColId);

      if (!sourceCol || !destCol) return prevColumns;

      // Find and remove task from source column
      const taskIndex = sourceCol.tasks.findIndex((t) => t.id === taskId);
      if (taskIndex === -1) return prevColumns;

      const [task] = sourceCol.tasks.splice(taskIndex, 1);

      // Add task to destination column
      if (overId === destColId) {
        // Dropped on column itself, add to end
        destCol.tasks.push(task);
      } else {
        // Dropped on a specific task
        const overIndex = destCol.tasks.findIndex((t) => t.id === overId);
        if (overIndex !== -1) {
          destCol.tasks.splice(overIndex, 0, task);
        } else {
          destCol.tasks.push(task);
        }
      }

      return newColumns;
    });
  };

  const reorderTasksInColumn = (
    columnId: string,
    activeId: string,
    overId: string
  ) => {
    setColumns((prevColumns) => {
      const newColumns = [...prevColumns];
      const column = newColumns.find((col) => col.id === columnId);

      if (!column) return prevColumns;

      const oldIndex = column.tasks.findIndex((t) => t.id === activeId);
      const newIndex = column.tasks.findIndex((t) => t.id === overId);

      column.tasks = arrayMove(column.tasks, oldIndex, newIndex);

      return newColumns;
    });
  };

  const handleAddCard = (columnId: string) => {
    setSelectedColumnId(columnId);
    setIsAddTaskModalOpen(true);
  };

  const handleAddTask = (task: Omit<Task, "id">) => {
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}`,
    };

    setColumns((prevColumns) =>
      prevColumns.map((col) =>
        col.id === selectedColumnId
          ? { ...col, tasks: [...col.tasks, newTask] }
          : col
      )
    );
  };

  const handleAddList = (title: string, color: string) => {
    const newColumn: Column = {
      id: `col-${Date.now()}`,
      title,
      color,
      tasks: [],
    };
    setColumns([...columns, newColumn]);
  };

  const handleAddBoard = (name: string, description: string) => {
    const newBoard: Board = {
      id: `board-${Date.now()}`,
      name,
      description,
    };
    setBoards([...boards, newBoard]);
    setSelectedBoardId(newBoard.id);
  };

  const selectedBoard = boards.find((b) => b.id === selectedBoardId);

  return (
    <>
      <PageMeta
        title="Quản lý công việc | TailAdmin"
        description="Trang quản lý công việc kiểu Trello"
      />

      <div className="flex items-center justify-between mb-6">
        <PageBreadCrumb pageTitle="Quản lý công việc" />

        {/* Board Selector */}
        <div className="flex items-center gap-3">
          <select
            value={selectedBoardId}
            onChange={(e) => setSelectedBoardId(e.target.value)}
            className="h-11 px-4 py-2.5 rounded-lg border border-gray-300 bg-white dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 text-sm font-medium"
          >
            {boards.map((board) => (
              <option key={board.id} value={board.id}>
                {board.name}
              </option>
            ))}
          </select>
          <button
            onClick={() => setIsAddBoardModalOpen(true)}
            className="px-4 py-2.5 text-sm font-medium text-brand-600 hover:text-brand-700 dark:text-brand-400"
          >
            + Tạo Board Mới
          </button>
        </div>
      </div>
      {/* 
      {selectedBoard && (
        <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
          {selectedBoard.description}
        </div>
      )} */}

      <div className="overflow-x-auto">
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 pb-4 min-h-[600px]">
            {columns.map((column) => (
              <TaskColumn
                key={column.id}
                column={column}
                onAddCard={handleAddCard}
              />
            ))}

            {/* Add another list button */}
            <div className="flex-shrink-0 w-[280px]">
              <button
                onClick={() => setIsAddListModalOpen(true)}
                className="w-full px-4 py-3 text-left text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800/50 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl transition"
              >
                + Add another list
              </button>
            </div>
          </div>

          <DragOverlay>
            {activeTask ? (
              <div className="rotate-3 opacity-90">
                <TaskCard task={activeTask} isDragging />
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* Modals */}
      <AddTaskModal
        isOpen={isAddTaskModalOpen}
        onClose={() => setIsAddTaskModalOpen(false)}
        onAdd={handleAddTask}
        columnId={selectedColumnId}
      />
      <AddListModal
        isOpen={isAddListModalOpen}
        onClose={() => setIsAddListModalOpen(false)}
        onAdd={handleAddList}
      />
      <AddBoardModal
        isOpen={isAddBoardModalOpen}
        onClose={() => setIsAddBoardModalOpen(false)}
        onAdd={handleAddBoard}
      />
    </>
  );
}
