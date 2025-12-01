import { ReactNode, useState } from "react";
import {
  Table as UITable,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Button from "../ui/button/Button";
import { ArrowRightIcon } from "../../icons";

export interface Column<T = any> {
  key: string;
  title: string;
  render?: (value: any, record: T, index: number) => ReactNode;
  width?: string;
  align?: "left" | "center" | "right";
}

interface TableProps<T = any> {
  columns: Column<T>[];
  data: T[];
  rowKey?: string | ((record: T) => string);
  pagination?: {
    current: number;
    pageSize: number;
    total: number;
    onChange: (page: number, pageSize: number) => void;
  };
  loading?: boolean;
  emptyText?: string;
}

export default function Table<T extends Record<string, any>>({
  columns,
  data,
  rowKey = "id",
  pagination,
  loading = false,
  emptyText = "Không có dữ liệu",
}: TableProps<T>) {
  const getRowKey = (record: T, index: number): string => {
    if (typeof rowKey === "function") {
      return rowKey(record);
    }
    return record[rowKey] || index.toString();
  };

  const getAlignClass = (align?: "left" | "center" | "right") => {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-end";
      default:
        return "text-start";
    }
  };

  const renderPagination = () => {
    if (!pagination) return null;

    const { current, pageSize, total, onChange } = pagination;
    const totalPages = Math.ceil(total / pageSize);
    const [currentPage, setCurrentPage] = useState(current);

    const handlePageChange = (page: number) => {
      setCurrentPage(page);
      onChange(page, pageSize);
    };

    const renderPageNumbers = () => {
      const pages: ReactNode[] = [];
      const maxVisible = 5;
      let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
      let endPage = Math.min(totalPages, startPage + maxVisible - 1);

      if (endPage - startPage < maxVisible - 1) {
        startPage = Math.max(1, endPage - maxVisible + 1);
      }

      // First page
      if (startPage > 1) {
        pages.push(
          <button
            key={1}
            onClick={() => handlePageChange(1)}
            className="px-3 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-white/[0.03]"
          >
            1
          </button>
        );
        if (startPage > 2) {
          pages.push(
            <span key="start-ellipsis" className="px-2">
              ...
            </span>
          );
        }
      }

      // Page numbers
      for (let i = startPage; i <= endPage; i++) {
        pages.push(
          <button
            key={i}
            onClick={() => handlePageChange(i)}
            className={`px-3 py-2 text-sm border rounded ${
              i === currentPage
                ? "bg-brand-500 text-white border-brand-500"
                : "border-gray-300 dark:text-white hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-white/[0.03]"
            }`}
          >
            {i}
          </button>
        );
      }

      // Last page
      if (endPage < totalPages) {
        if (endPage < totalPages - 1) {
          pages.push(
            <span key="end-ellipsis" className="px-2">
              ...
            </span>
          );
        }
        pages.push(
          <button
            key={totalPages}
            onClick={() => handlePageChange(totalPages)}
            className="px-3 py-2 text-sm border border-gray-300 rounded hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-white/[0.03]"
          >
            {totalPages}
          </button>
        );
      }

      return pages;
    };

    return (
      <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 dark:border-white/[0.05]">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Hiển thị {(currentPage - 1) * pageSize + 1} -{" "}
          {Math.min(currentPage * pageSize, total)} của {total} bản ghi
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="rotate-180"
          >
            <ArrowRightIcon />
          </Button>
          {renderPageNumbers()}
          <Button
            size="sm"
            variant="outline"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ArrowRightIcon />
          </Button>
        </div>
      </div>
    );
  };

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <UITable>
          {/* Table Header */}
          <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column.key}
                  isHeader
                  className={`px-5 py-3 font-medium text-gray-500 text-theme-xs dark:text-gray-400 ${getAlignClass(
                    column.align
                  )}`}
                  style={{ width: column.width }}
                >
                  {column.title}
                </TableCell>
              ))}
            </TableRow>
          </TableHeader>

          {/* Table Body */}
          <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="px-5 py-8 text-center text-gray-500 dark:text-gray-400"
                >
                  Đang tải...
                </TableCell>
              </TableRow>
            ) : data.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="px-5 py-8 text-center text-gray-500 dark:text-gray-400"
                >
                  {emptyText}
                </TableCell>
              </TableRow>
            ) : (
              data.map((record, index) => (
                <TableRow key={getRowKey(record, index)}>
                  {columns.map((column) => {
                    const value = record[column.key];
                    return (
                      <TableCell
                        key={column.key}
                        className={`px-5 py-4 text-theme-sm ${getAlignClass(
                          column.align
                        )}`}
                      >
                        {column.render
                          ? column.render(value, record, index)
                          : value}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            )}
          </TableBody>
        </UITable>
      </div>

      {/* Pagination */}
      {renderPagination()}
    </div>
  );
}
