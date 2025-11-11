import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function EmployeeDashboard() {
  const [employees, setEmployees] = useState([]);

  const navigate = useNavigate();

  // Fetch employees on mount
  useEffect(() => {
    axios
      .get("https://employee-curd-management.onrender.com/getAll")
      .then((response) => setEmployees(response.data))
      .catch((error) => console.log("Something went wrong:", error));
  }, []);

  // Delete employee by ID (no refresh)
  const DeleteEmployee = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      axios
        .delete(`https://employee-curd-management.onrender.com/delete?id=${id}`) // ✅ removed space after ?id=
        .then((response) => {
          // ✅ assuming backend returns true on successful deletion
          if (response.data === true || response.status === 200) {
            alert("Employee deleted successfully!");

            // ✅ remove deleted employee instantly
            setEmployees((prevEmployees) =>
              prevEmployees.filter((emp) => emp.id !== id)
            );
          } else {
            alert("Failed to delete employee.");
          }
        })
        .catch((error) => {
          console.error("Error deleting employee:", error);
          alert("Error deleting employee. Please try again.");
        });
    }
  };

  /**
   * Navigate to the employee profile view for a specific employee.
   *
   * @param {string|number} id - The employee's identifier (numeric or string).
   * @returns {void}
   */
  const showEmployee= (id) =>{
    // nevigate to employeeProfile with specific id
    navigate(`/employee-profile/${id}`);
  } //1.19.20
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center p-6">
      {/* Header */}
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Employee Dashboard
      </h1>

      {/* Table Container */}
      <div className="overflow-x-auto w-full max-w-5xl bg-white shadow-lg rounded-2xl border border-gray-200">
        <table className="w-full border-collapse text-sm sm:text-base">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="py-3 px-4 text-left">#</th>
              <th className="py-3 px-4 text-left">ID</th>
              <th className="py-3 px-4 text-left">Name</th>
              <th className="py-3 px-4 text-left">Email</th>
              <th className="py-3 px-4 text-left">Password</th>
              <th className="py-3 px-4 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((emp, index) => (
                <tr
                  key={emp.id}
                  className={`${
                    index % 2 === 0 ? "bg-gray-50" : "bg-white"
                  } hover:bg-blue-50 transition`}
                >
                  <td className="py-3 px-4">{index + 1}</td>
                  <td className="py-3 px-4">{emp.id}</td>
                  <td className="py-3 px-4 font-medium text-gray-800">
                    {emp.name}
                  </td>
                  <td className="py-3 px-4 text-gray-600">{emp.email}</td>
                  <td className="py-3 px-4 text-gray-500">{emp.password}</td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={() => DeleteEmployee(emp.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 mr-3 rounded-lg text-sm"
                    >
                      Delete
                    </button>

                    <button
                      onClick={() => showEmployee(emp.id)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-lg text-sm"
                    >
                      Update
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-6 text-gray-500 italic"
                >
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default EmployeeDashboard;
