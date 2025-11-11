import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-8">
      <div className="max-w-7xl mx-auto px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold mb-2">Employee</h2>
          <p className="text-gray-400">
            Building modern web applications with responsive design and Tailwind CSS.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-2">Quick Links</h3>
          <ul className="space-y-1">
            <li>
              <a href="/about" className="hover:text-orange-400 transition duration-300">
                About
              </a>
            </li>
            <li>
              <a href="/login" className="hover:text-orange-400 transition duration-300">
                Login
              </a>
            </li>
            <li>
              <a href="/register" className="hover:text-orange-400 transition duration-300">
                Register
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-2">Contact</h3>
          <p className="text-gray-400">Email: info@mywebsite.com</p>
          <p className="text-gray-400">Phone: +91 123 456 7890</p>
          <div className="flex space-x-3 mt-2">
            <a href="#" className="hover:text-orange-400 transition duration-300">Facebook</a>
            <a href="#" className="hover:text-orange-400 transition duration-300">Twitter</a>
            <a href="#" className="hover:text-orange-400 transition duration-300">LinkedIn</a>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-4">
        <p className="text-center text-gray-500 text-sm py-4">
          &copy; {new Date().getFullYear()} MyWebsite. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
