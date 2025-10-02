import { useState } from "react";
import { InputField } from "./components/InputField/InputField";
import { DataTable } from "./components/DataTable/DataTable";

type Person = {
  id: number;
  name: string;
  age: number;
};

function App() {
  const [name, setName] = useState("");

  const data: Person[] = [
    { id: 1, name: "John", age: 28 },
    { id: 2, name: "Jane", age: 32 },
  ];

  const columns: { title: string; dataIndex: keyof Person; sortable?: boolean }[] = [
    { title: "Name", dataIndex: "name", sortable: true },
    { title: "Age", dataIndex: "age", sortable: true },
  ];

  return (
    <div className="p-6 space-y-6">
      <InputField
        label="Name"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        helperText="Type your name"
      />
      <DataTable<Person> data={data} columns={columns} selectable />
    </div>
  );
}

export default App;
