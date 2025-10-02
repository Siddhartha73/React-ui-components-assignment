import React, { useState } from "react";

export interface Column<T> {
  key: keyof T;
  header: string;
  sortable?: boolean;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  loading?: boolean;
  emptyMessage?: string;
}

export function DataTable<T extends { id: string | number }>({
  columns,
  data,
  loading = false,
  emptyMessage = "No data available",
}: DataTableProps<T>) {
  const [sortConfig, setSortConfig] = useState<{
    key: keyof T;
    direction: "asc" | "desc";
  } | null>(null);

  const [selectedRows, setSelectedRows] = useState<Set<string | number>>(
    new Set()
  );

  // Sorting logic
  const sortedData = React.useMemo(() => {
    if (!sortConfig) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const toggleSort = (key: keyof T) => {
    setSortConfig((prev) =>
      prev?.key === key && prev.direction === "asc"
        ? { key, direction: "desc" }
        : { key, direction: "asc" }
    );
  };

  const toggleRowSelection = (id: string | number) => {
    setSelectedRows((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  if (loading) {
    return (
      <div role="status" aria-live="polite" className="p-4 text-gray-600">
        Loading...
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div role="note" className="p-4 text-gray-600">
        {emptyMessage}
      </div>
    );
  }

  return (
    <table className="w-full border-collapse border border-gray-300" role="table">
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={String(col.key)}
              scope="col"
              role="columnheader"
              aria-sort={
                sortConfig?.key === col.key
                  ? sortConfig.direction === "asc"
                    ? "ascending"
                    : "descending"
                  : "none"
              }
              onClick={col.sortable ? () => toggleSort(col.key) : undefined}
              className={`border border-gray-300 px-4 py-2 text-left cursor-${
                col.sortable ? "pointer" : "default"
              }`}
            >
              {col.header}
              {col.sortable &&
                sortConfig?.key === col.key &&
                (sortConfig.direction === "asc" ? " 🔼" : " 🔽")}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row) => (
          <tr
            key={row.id}
            role="row"
            aria-selected={selectedRows.has(row.id)}
            tabIndex={0}
            onClick={() => toggleRowSelection(row.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggleRowSelection(row.id);
              }
            }}
            className={`border border-gray-300 cursor-pointer ${
              selectedRows.has(row.id) ? "bg-blue-100" : ""
            }`}
          >
            {columns.map((col) => (
              <td key={String(col.key)} className="border px-4 py-2">
                {String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
