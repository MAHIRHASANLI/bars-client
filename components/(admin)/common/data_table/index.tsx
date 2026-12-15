
"use client";

import {  useState } from "react";
import { DataTableColumn } from "../data_table_types";
import TableEmptyComponent from "../data_table_empty";
import TablePaginationComponent from "../data_table_pagination";
 
type DataTableProps<T> = {
  data: T[];
  columns: DataTableColumn<T>[];
  getRowKey: (item: T) => string | number;
  pageSize?: number;
};

export default function DataTableComponent<T>({
  data,
  columns,
  getRowKey,
  pageSize = 5,
}: DataTableProps<T>) {
  const [currentPage, setCurrentPage] = useState(1);

  // Məlumat dəyişdikdə ilk səhifəyə qayıt
 

  // Ümumi səhifə sayı
  const totalPages = Math.ceil(data.length / pageSize);

  // Cari səhifənin məlumatları
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = data.slice(startIndex, startIndex + pageSize);

  // Səhifə dəyişmək
  const changePage = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="w-full">
      {/* Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-225 text-left">
          <thead className="border-y border-gray-100 bg-gray-50 dark:border-gray-800 dark:bg-gray-800/40">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-5 py-3 text-sm font-medium text-gray-500 dark:text-gray-400"
                >
                  {column.title}
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {currentData.length > 0 ? (
              currentData.map((item) => (
                <tr key={getRowKey(item)}>
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`px-5 py-4 ${column.className ?? ""}`}
                    >
                      {column.render(item)}  
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <TableEmptyComponent colSpan={columns.length} />
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <TablePaginationComponent
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={data.length}
        pageSize={pageSize}
        onPageChange={changePage}
      />
    </div>
  );
}
