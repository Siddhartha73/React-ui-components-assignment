import { render, screen, fireEvent } from "@testing-library/react";
import { DataTable } from "./DataTable";
import type { Column } from "./DataTable";

interface TestRow {
  id: number;
  name: string;
}

const columns: Column<TestRow>[] = [
  { key: "id", header: "ID", sortable: true },
  { key: "name", header: "Name", sortable: true },
];

const data: TestRow[] = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

describe("DataTable", () => {
  it("renders data rows", () => {
    render(<DataTable<TestRow> columns={columns} data={data} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });

  it("shows loading state with role=status", () => {
    render(<DataTable<TestRow> columns={columns} data={[]} loading />);
    const status = screen.getByRole("status");
    expect(status).toHaveTextContent("Loading...");
  });

  it("shows empty state with role=note", () => {
    render(<DataTable<TestRow> columns={columns} data={[]} />);
    expect(screen.getByRole("note")).toHaveTextContent("No data available");
  });

  it("allows sorting by column header", () => {
    render(<DataTable<TestRow> columns={columns} data={data} />);
    const header = screen.getByRole("columnheader", { name: /Name/ });
    fireEvent.click(header);
    expect(header).toHaveAttribute("aria-sort", "ascending");
    fireEvent.click(header);
    expect(header).toHaveAttribute("aria-sort", "descending");
  });

  it("supports row selection via mouse click", () => {
    render(<DataTable<TestRow> columns={columns} data={data} />);
    const row = screen.getByRole("row", { name: /Alice/ });
    fireEvent.click(row);
    expect(row).toHaveAttribute("aria-selected", "true");
  });

  it("supports row selection via keyboard (Enter)", () => {
    render(<DataTable<TestRow> columns={columns} data={data} />);
    const row = screen.getByRole("row", { name: /Bob/ });
    row.focus();
    fireEvent.keyDown(row, { key: "Enter" });
    expect(row).toHaveAttribute("aria-selected", "true");
  });

  it("supports row selection via keyboard (Space)", () => {
    render(<DataTable<TestRow> columns={columns} data={data} />);
    const row = screen.getByRole("row", { name: /Bob/ });
    row.focus();
    fireEvent.keyDown(row, { key: " " });
    expect(row).toHaveAttribute("aria-selected", "true");
  });
});
