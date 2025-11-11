import React from "react";
import { Link } from "react-router-dom";

function WelcomeMenu() {
  return (
    <nav className="flex justify-between items-center bg-gray-900 text-white px-8 py-4">
      {/* Logo */}
      <div className="text-2xl font-bold cursor-pointer">
        MyWebsite
      </div>

      {/* Navigation Links */}
      <ul className="flex space-x-6 items-center">
        <li>
          <Link
            to ={"/about"}
            className="hover:text-orange-400 transition duration-300"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to={"/login"}
            className="border border-white px-4 py-1 rounded-full hover:bg-white hover:text-gray-900 transition duration-300"
          >
            Login
          </Link>
        </li>
        <li>
          <Link
            to ={"/register"}
            className="bg-orange-500 px-4 py-1 rounded-full hover:bg-orange-600 transition duration-300"
          >
            Register
          </Link>
        </li>
      </ul>
    </nav>
  );
}

export default WelcomeMenu;
