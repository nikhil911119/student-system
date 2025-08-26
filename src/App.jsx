import React, { useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import "./App.css";

const App = () => {
  const [students, setStudents] = useState([]);

  const addStudent = (student) => {
    setStudents([...students, student]);
  };

  return (
    <div className="p-6 w-[100vw] space-y-8">
      <div className="border rounded-lg shadow-md p-6">
        <div className="heading flex justify-between align-middle ">
          <h2 className="text-lg font-semibold mb-4">Add Student</h2>
          <ul className="left flex justify-between align-middle gap-[20px]">
            <li>Add Record</li>
            <li>View Record</li>
          </ul>
        </div>
        <StudentForm onAdd={addStudent} />
      </div>

      <div className="border rounded-lg shadow-md p-6">
        <div className="heading flex justify-between align-middle border-b">
          <h2 className="text-lg font-semibold mb-4">Student Record System</h2>
          <ul className="left flex justify-between align-middle gap-[20px]">
            <li>Add Record</li>
            <li>View Record</li>
          </ul>
        </div>
        <StudentTable students={students} />
      </div>
    </div>
  );
};

export default App;
