import React from "react";

export default function StudentTable({ students }) {
  return (
    <div className="border p-4 rounded">
      <h2 className="text-lg font-semibold mb-2">Student Record System</h2>
      <table className="w-full border-collapse border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">S. N.</th>
            <th className="border px-2 py-1">Name</th>
            <th className="border px-2 py-1">Email</th>
            <th className="border px-2 py-1">Phone</th>
            <th className="border px-2 py-1">Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student, index) => (
            <tr key={index}>
              <td className="border px-2 py-1">{index + 1}</td>
              <td className="border px-2 py-1">{student.name}</td>
              <td className="border px-2 py-1">{student.email}</td>
              <td className="border px-2 py-1">{student.phone}</td>
              <td className="border px-2 py-1">
                <button className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300">
                  View Detail
                </button>
              </td>
            </tr>
          ))}
          {students.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center py-2">No records found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
