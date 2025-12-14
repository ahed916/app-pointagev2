// src/components/ProfessorStudentTable.jsx
import React, { useState, useMemo, useCallback } from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Input,
  User,
  Pagination,
} from "@heroui/react";

// Reuse your existing SearchIcon or define it here
const SearchIcon = (props) => {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      focusable="false"
      height="1em"
      role="presentation"
      viewBox="0 0 24 24"
      width="1em"
      {...props}
    >
      <path
        d="M11.5 21C16.7467 21 21 16.7467 21 11.5C21 6.25329 16.7467 2 11.5 2C6.25329 2 2 6.25329 2 11.5C2 16.7467 6.25329 21 11.5 21Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M22 22L20 20"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
};

export const columns = [
  { name: "NAME", uid: "nom", sortable: true },
  { name: "EMAIL", uid: "email", sortable: true },
  { name: "CLASS", uid: "classe", sortable: true },
  { name: "SUBJECT", uid: "subject", sortable: true },
];

const INITIAL_VISIBLE_COLUMNS = ["nom", "email", "classe", "subject"];

export default function ProfessorStudentTable({ students = [], loading = false, error = null }) {
  const [filterValue, setFilterValue] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [sortDescriptor, setSortDescriptor] = useState({
    column: "nom",
    direction: "ascending",
  });
  const [page, setPage] = useState(1);

  const hasSearchFilter = Boolean(filterValue);

  const headerColumns = useMemo(() => {
    return columns.filter((column) => INITIAL_VISIBLE_COLUMNS.includes(column.uid));
  }, []);
  const filteredItems = useMemo(() => {
    let filteredStudents = [...students];

    if (hasSearchFilter) {
      filteredStudents = filteredStudents.filter((student) =>
        student.nom?.toLowerCase().includes(filterValue.toLowerCase()) ||
        student.email?.toLowerCase().includes(filterValue.toLowerCase()) ||
        student.classe?.toLowerCase().includes(filterValue.toLowerCase()) ||
        student.subject?.toLowerCase().includes(filterValue.toLowerCase())
      );
    }

    return filteredStudents;
  }, [students, filterValue]);
  const pages = Math.ceil(filteredItems.length / rowsPerPage) || 1;

  const items = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    const end = start + rowsPerPage;
    return filteredItems.slice(start, end);
  }, [page, filteredItems, rowsPerPage]);

  const sortedItems = useMemo(() => {
    return [...items].sort((a, b) => {
      const first = a[sortDescriptor.column];
      const second = b[sortDescriptor.column];
      const cmp = first < second ? -1 : first > second ? 1 : 0;
      return sortDescriptor.direction === "descending" ? -cmp : cmp;
    });
  }, [sortDescriptor, items]);
  const renderCell = useCallback((student, columnKey) => {
    const cellValue = student[columnKey];

    switch (columnKey) {
      case "nom":
        return (
          <User
            avatarProps={{ radius: "lg", src: student.avatar }}
            name={cellValue}
            description={student.email}
          >
            {student.email}
          </User>
        );
      default:
        return cellValue ?? "—";
    }
  }, []);
  const onNextPage = useCallback(() => {
    if (page < pages) setPage(page + 1);
  }, [page, pages]);

  const onPreviousPage = useCallback(() => {
    if (page > 1) setPage(page - 1);
  }, [page]);

  const onSearchChange = useCallback((value) => {
    setFilterValue(value);
    setPage(1);
  }, []);

  const onClear = useCallback(() => {
    setFilterValue("");
    setPage(1);
  }, []);

  const topContent = useMemo(() => {
    return (
      <div className="flex flex-col gap-4 mb-4">
        <div className="flex justify-between gap-3 items-end">
          <Input
            isClearable
            className="w-full sm:max-w-[44%]"
            placeholder="Search by name, email, class, or subject..."
            startContent={<SearchIcon />}
            value={filterValue}
            onClear={onClear}
            onValueChange={onSearchChange}
          />
          <div className="text-default-400 text-small">
            Total {students.length} students
          </div>
        </div>
      </div>
    );
  }, [filterValue, students.length, onSearchChange, onClear]);
  const bottomContent = useMemo(() => {
    return (
      <div className="py-2 px-2 flex justify-center">
        <Pagination
          isCompact
          showControls
          showShadow
          color="primary"
          page={page}
          total={pages}
          onChange={setPage}
        />
      </div>
    );
  }, [page, pages]);
  
  return (
    <>
      {loading ? (
        <div className="p-6 bg-gray-50 min-h-[400px] flex items-center justify-center">
          <p>Loading students...</p>
        </div>
      ) : error ? (
        <div className="p-6 bg-gray-50 min-h-[400px] flex items-center justify-center">
          <p className="text-red-600">Error: {error}</p>
        </div>
      ) : (
        <Table
          aria-label="Professor's students table"
          bottomContent={bottomContent}
          bottomContentPlacement="outside"
          classNames={{
            wrapper: "max-h-[600px]",
          }}
          sortDescriptor={sortDescriptor}
          topContent={topContent}
          topContentPlacement="outside"
          onSortChange={setSortDescriptor}
        >
         <TableHeader columns={headerColumns}>
            {(column) => (
              <TableColumn
                key={column.uid}
                allowsSorting={column.sortable}
              >
                {column.name}
              </TableColumn>
            )}
          </TableHeader>
          <TableBody emptyContent={"No students found"} items={sortedItems}>
            {(item) => (
              <TableRow key={item.id}>
                {(columnKey) => <TableCell>{renderCell(item, columnKey)}</TableCell>}
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </>
  );
}

