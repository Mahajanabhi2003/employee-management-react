import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate, useParams } from "react-router-dom";

function EmployeeProfile() {

  const { id } = useParams();  // ✅ get ID from URL
  const navigate = useNavigate();  // ✅ used for navigation

  const [employee, setemployee] = useState({
    id: 0,
    name: "",
    email: "",
    password: "",
  });

  // ✅ Fetch employee by ID
  useEffect(() => {
    if (!id) return;
    axios
      .get(`https://employee-curd-management.onrender.com/getById?id=${id}`)
      .then((response) => setemployee(response.data))
      .catch((error) => alert(error.message || "Something went wrong"));
  }, [id]);

  // ✅ Input Handler
  const inputHandler = (e) => {
    const { name, value } = e.target;
    setemployee((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Update API Call
  const Update = (e) => {
    e.preventDefault();

    axios
      .put("https://employee-curd-management.onrender.com/update", employee) // ✅ Ensure backend has @PutMapping
      .then((response) => {
        alert("Updated Successfully ✅");
        navigate("/dashboard"); // ✅ Correct navigation
      })
      .catch((error) => alert(error.message || "Something went wrong"));

    reset();
  };

  // ✅ Reset form
  const reset = () => {
    setemployee({
      id: 0,
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-semibold text-center text-indigo-600 mb-6">
          Update Account
        </h2>

        <form onSubmit={Update} className="space-y-5">
          
          {/* ID */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">ID</label>
            <input
              type="number"
              name="id"
              value={employee.id}
              readOnly
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          {/* Name */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={employee.name}
              onChange={inputHandler}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter full name"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={employee.email}
              onChange={inputHandler}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter email"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={employee.password}
              onChange={inputHandler}
              required
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
              placeholder="Enter password"
            />
          </div>

          {/* Update Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-lg font-semibold hover:bg-indigo-700 transition duration-200"
          >
            Update
          </button>

        </form>

        <p className="text-sm text-gray-600 mt-4 text-center">
          Want to Login Again?{" "}
          <Link
            to= {"/login"}
            className="text-indigo-600 font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default EmployeeProfile;
